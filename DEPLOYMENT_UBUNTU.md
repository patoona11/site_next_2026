# สรุปการติดตั้งและแก้ไขปัญหาระบบเว็บ ITECH27 บน Ubuntu 26.04

เอกสารฉบับนี้สรุปโครงสร้างระบบ การตั้งค่า การแก้ไขปัญหาทั้งหมดที่ดำเนินการไปแล้ว และขั้นตอนที่ต้องทำต่อสำหรับเว็บไซต์คณะเทคโนโลยีอุตสาหกรรม มหาวิทยาลัยนครพนม (`https://itech.npu.ac.th/itech27/`) บนเซิร์ฟเวอร์ **Ubuntu 26.04** (`itech2024-server` / `10.232.10.28`)

---

## 1. สถาปัตยกรรมระบบและการวิ่งของทราฟฟิก (System Architecture)

```mermaid
flowchart LR
    User["ผู้ใช้งาน (HTTPS 443)"] --> IIS["IIS Reverse Proxy (202.29.55.24)"]
    IIS --> FW["Gateway / Firewall IPS (10.232.10.254)"]
    FW --> Apache["Apache2 บน Ubuntu 26.04 (10.232.10.28:80)"]
    Apache -->|"Path: /"| PHP["/home/itech_admin/public_html/index.php"]
    Apache -->|"Path: /itech27/*"| Next["Next.js Standalone (127.0.0.1:3100)"]
    Next --> Supabase["Supabase (Database & Storage)"]
```

| ส่วนประกอบ | รายละเอียด |
| :--- | :--- |
| **หน้าหลักโดเมน (`/`)** | เสิร์ฟไฟล์ `index.php` จาก `/home/itech_admin/public_html/` ผ่าน Apache2 |
| **เว็บคณะตัวใหม่ (`/itech27/`)** | Next.js `16.2.9` รันโหมด `standalone` ที่ `127.0.0.1:3100` คุมด้วย `systemd` (`itech27.service`) |
| **หน้าผู้ดูแลระบบ (`/itech27/admin/`)** | ระบบจัดการเนื้อหา (CMS) เชื่อมต่อกับฐานข้อมูลและ Storage ของ **Supabase** |
| **หน้าใหม่ที่เพิ่ม (`/itech27/external-links/`)** | ศูนย์รวมลิงก์ระบบภายนอกและบริการออนไลน์ พร้อมภาพแบนเนอร์เฉพาะ |

---

## 2. การตั้งค่า Next.js สำหรับ Subpath `/itech27`

ปรับไฟล์ `next.config.ts` เพื่อให้ทำงานภายใต้พาธ `/itech27/` หลัง Apache2 และ IIS Gateway ได้โดยไม่เกิด Redirect Loop หรือรูปภาพหาย:

```ts
const nextConfig: NextConfig = {
  basePath: "/itech27",
  trailingSlash: true,
  output: "standalone",
  images: {
    unoptimized: true,
    remotePatterns,
  },
};
```

- **`basePath: "/itech27"`**: กำหนดให้ทุก route และไฟล์ `_next/static` อยู่ภายใต้ `/itech27`
- **`trailingSlash: true`**: แก้ปัญหา **Infinite Redirect Loop** (`301` ↔ `308`) เนื่องจากตัว Gateway ด้านหน้าบังคับเติม `/` ปิดท้าย URL
- **`images.unoptimized: true`**: แก้ปัญหารูปภาพขึ้น `400 Bad Request` จาก `/_next/image/` เมื่อรันผ่าน Reverse Proxy หลายชั้น โดยเปลี่ยนให้โหลดไฟล์ภาพตรงจาก `/itech27/...`
- **`output: "standalone"`**: ลดขนาดโปรเซสตอนรันจริงบนเซิร์ฟเวอร์

> **สำคัญ:** เนื่องจากใช้โหมด `output: "standalone"` ทุกครั้งที่รัน `npm run build` เสร็จ **ต้องคัดลอก** โฟลเดอร์ `public` และ `.next/static` เข้าไปใน `.next/standalone/` เสมอ ไม่เช่นนั้นรูปภาพใหม่หรือไฟล์ CSS/JS จะไม่แสดงผล

---

## 3. รายการแก้ไขโค้ดและฟีเจอร์ที่เพิ่มใหม่ (อัปเดตขึ้น GitHub แล้ว)

การแก้ไขทั้งหมดถูก push ขึ้น Repository `https://github.com/patoona11/site_next_2026.git` (branch `main`, commit ล่าสุด `ebebd5f`) เรียบร้อยแล้ว:

1. **แก้ปัญหา API ในหน้าเว็บและหน้า Admin (`404` และ `308 Redirect`)**
   - เติม prefix และ `/` ปิดท้ายเป็น `"/itech27/api/.../"` ครบทั้ง 14 จุด ในไฟล์:
     - `src/components/Navigation.tsx` (`/itech27/api/settings/`)
     - `src/components/admin/AdminDashboard.tsx` (`/itech27/api/admin/auth/`, `/itech27/api/admin/posts/`, `/itech27/api/admin/upload/`)
     - `src/components/admin/AdminSettingsPanel.tsx` (`/itech27/api/admin/settings/`)
     - `src/components/admin/SocialImportPanel.tsx` (`/itech27/api/admin/social-import/`)
   - การใส่ `/` ปิดท้ายช่วยให้คำสั่ง `POST` / `PUT` / `DELETE` ตอนบันทึกข่าวไม่ต้องโดน `308 Permanent Redirect` ซ้ำ

2. **แก้ปัญหาเข้าสู่ระบบ Admin แล้วขึ้น `"คำขอไม่ได้มาจากเว็บไซต์นี้"` (`403 Forbidden`)**
   - ปรับฟังก์ชัน `isSameOrigin()` ใน `src/lib/admin-auth.ts` ให้ตรวจสอบ header `x-forwarded-host` และ `host` (`itech.npu.ac.th`) ที่ส่งมาจาก Apache2 Reverse Proxy ควบคู่กับ `NEXT_PUBLIC_SITE_URL`

3. **สร้างหน้า `Link ระบบภายนอก` (`/itech27/external-links/`) พร้อมแบนเนอร์**
   - สร้างภาพแบนเนอร์ใหม่ที่ `public/external-links-banner.jpg`
   - สร้างหน้า `src/app/external-links/page.tsx` รวบรวมลิงก์ระบบบริการนักศึกษา (`reg`, `admission`, `arit`, `edu`, `job`), ระบบมหาวิทยาลัย (`npu.ac.th`, ระบบเดิม `/home/`, Facebook) และลิงก์ภายในคณะ
   - เชื่อมลิงก์เข้ากับเมนู **"บริการออนไลน์"** บนแถบเมนูหลักและส่วนท้ายเว็บ (`src/components/Footer.tsx`)

4. **รองรับ Docker บน Linux**
   - เพิ่ม `extra_hosts: ["host.docker.internal:host-gateway"]` ใน `docker-compose.yml`

---

## 4. การตั้งค่า Apache2 และ Systemd บน Ubuntu 26.04

### 4.1 Apache2 VirtualHost (`/etc/apache2/sites-available/business.conf`)
ปิด `itech27-main.conf` และเปิดใช้ `business.conf` เพื่อให้หน้าแรก `/` วิ่งไปหา `index.php` ก่อน และส่งเฉพาะ `/itech27` ไปหา Next.js:

```apache
<VirtualHost *:80>
    DocumentRoot /home/itech_admin/public_html
    DirectoryIndex index.php index.html

    <Directory /home/itech_admin/public_html>
        Options Indexes FollowSymLinks
        AllowOverride All
        Require all granted
    </Directory>

    ProxyPreserveHost On
    ProxyPass /itech27 http://127.0.0.1:3100/itech27
    ProxyPassReverse /itech27 http://127.0.0.1:3100/itech27
</VirtualHost>
```

คำสั่งจัดการ Apache2:
```bash
sudo a2enmod proxy proxy_http
sudo a2dissite itech27-main.conf
sudo a2ensite business.conf
sudo apache2ctl configtest && sudo systemctl reload apache2
```

### 4.2 ไฟล์ Environment (`/home/itech_admin/public_html/itech27/.env.local`)
เซอร์วิส `/etc/systemd/system/itech27.service` อ่านค่าจากไฟล์ `.env.local` โดยตรง ตรวจสอบให้แน่ใจว่ามีค่าสำคัญครบและ **ไม่มีบรรทัด `NEXT_PUBLIC_SITE_URL` ซ้ำกัน**:

```env
NEXT_PUBLIC_SITE_URL=https://itech.npu.ac.th/itech27
CMS_BACKEND=supabase
NEXT_PUBLIC_SUPABASE_URL=https://<your-project>.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
SUPABASE_SECRET_KEY=sb_secret_...
SUPABASE_STORAGE_BUCKET=cms-media
ADMIN_USERNAME=admin
ADMIN_PASSWORD=...
ADMIN_SESSION_SECRET=...
```

---

## 5. วิเคราะห์สาเหตุและวิธีแก้ "บันทึกข่าวไม่ได้" และเว็บขึ้น `502` นาน 10 นาที

จากการตรวจสอบ `other_vhosts_access.log` และดักแพ็กเก็ตด้วย `tcpdump` บนการ์ดแลน `ens19` พบสาเหตุร่วมกัน 2 ส่วนดังนี้:

### ส่วนที่ 1: ฝั่งโค้ดเรียก API แบบไม่มี `/` ปิดท้าย (แก้ไขแล้วใน Commit `ebebd5f`)
- เดิมหน้า Admin ยิง `POST /itech27/api/admin/posts` (ไม่มี `/` ต่อท้าย) ทำให้ชนกับ `trailingSlash: true` และเกิด `308 Redirect`
- **วิธีแก้:** ดึงโค้ดล่าสุด (`ebebd5f`) บนเครื่อง Ubuntu แล้ว Build + Restart ใหม่ (ดูคำสั่งในหัวข้อที่ 7)

### ส่วนที่ 2: ระบบ Firewall / IPS ของมหาวิทยาลัยบล็อกชั่วคราว 10 นาที
- **หลักฐานจาก Log และ `tcpdump`:**
  - เวลา `14:36:09` เกิดคำสั่ง `POST /itech27/api/admin/posts HTTP/1.1` แล้วสายถูกตัดกลางคัน (Apache บันทึก `400 0`)
  - ทันทีหลังจากนั้น ตั้งแต่ `14:36:09` ถึง `14:46:09` (ครบ **10 นาทีเป๊ะ**) ทั้งหน้า `/` และ `/itech27/` ขึ้น `502` ที่เวลา `~2.1 วินาที`
  - ผล `tcpdump` บน `ens19` พบว่าไม่มีแพ็กเก็ต `SYN` มาถึงเครื่อง Ubuntu เลย แต่มีแพ็กเก็ต `Flags [R.]` (`TCP Reset`) ยิงตัดสายมาจากเกตเวย์ `10.232.10.254` (MAC `2c:4c:7d:bb:42:f0`) ทุก `0.5 วินาที` และพอพ้น `14:46:09` เว็บก็กลับมา `200 OK` อัตโนมัติ

> **คำเตือน:** เนื่องจากทราฟฟิกระหว่าง **IIS Reverse Proxy (`202.29.55.24`)** กับ **Ubuntu (`10.232.10.28:80`)** วิ่งเป็น HTTP ธรรมดา (พอร์ต 80 ไม่เข้ารหัส) ผ่านอุปกรณ์ Firewall/IPS (`10.232.10.254`) เมื่อแอดมินส่งเนื้อหาข่าวที่มีแท็ก HTML, ลิงก์ยาว ๆ หรือเปิดหน้าอย่าง `/home/wp-login.php` ระบบ IPS/WAF ของไฟร์วอลล์จึงเข้าใจผิดว่าเป็นการโจมตีเว็บ และสั่งแบนคู่สาย `202.29.55.24 ↔ 10.232.10.28:80` เป็นเวลา 10 นาที

**แนวทางแก้ไขถาวร:**
1. อัปเดตโค้ดล่าสุด (`ebebd5f`) บน Ubuntu ก่อนแล้วทดสอบบันทึกข่าวข้อความสั้น ๆ
2. หากบันทึกข่าวที่มีเนื้อหา HTML/ลิงก์แล้วยังเกิดอาการเว็บค้าง `502` นาน 10 นาที ให้แจ้ง **ทีมดูแลเครือข่าย/Firewall ของมหาวิทยาลัย** ให้ช่วยตั้งค่า **Whitelist (Bypass IPS / WAF Inspection)** สำหรับทราฟฟิกภายในระหว่าง:
   - **ต้นทาง:** `202.29.55.24` (IIS Reverse Proxy)
   - **ปลายทาง:** `10.232.10.28` พอร์ต `80/tcp` (ITECH Web Server)
3. ตรวจสอบตาราง `content_posts` บน Supabase ว่าสร้าง Schema ครบตรงตามไฟล์ในโฟลเดอร์ `supabase/` และค่า `NEXT_PUBLIC_SUPABASE_URL` ใน `.env.local` เป็นโดเมน `.supabase.co` ที่ถูกต้อง

---

## 6. การเชื่อมต่อ Antigravity Remote-SSH และตั้งค่า CPU ของ VM

- **SSH Key Authentication (พอร์ต `4422`):** ตั้งค่าคีย์ `ed25519` และ `~/.ssh/config` (`Host itech2024-server`) บน Windows เรียบร้อยแล้ว สามารถรัน `ssh itech2024-server` เข้าเครื่องได้โดยไม่ต้องใช้รหัสผ่าน
- **สาเหตุที่ Antigravity Remote-SSH เปิดไม่ขึ้น (`exit code 132`):**
  - VM ตัวนี้รันอยู่บน **KVM / Proxmox** โดยตั้ง CPU จำลองเป็น `Intel Core 2 Duo T7700` ซึ่งไม่มีชุดคำสั่ง **`aes` (AES-NI)** (`AES: NO`)
  - **วิธีแก้บน Proxmox / KVM:** ไปที่ **Hardware → Processors → Edit** เปลี่ยน **Type** เป็น **`host`** (หรือ `x86-64-v2-AES`) จากนั้นสั่ง **Shutdown** VM ให้ดับสนิทแล้วกด **Start** ใหม่ (ห้ามใช้แค่คำสั่ง `reboot` ใน Ubuntu)

---

## 7. คำสั่งสำหรับอัปเดตเว็บไซต์บน Ubuntu (Cheat Sheet)

ก๊อปปี้คำสั่งชุดนี้ไปรันบนเครื่อง Ubuntu ทุกครั้งที่มีการแก้ไขโค้ดและ push ขึ้น GitHub (รวมถึงรันตอนนี้เพื่อดึงตัวแก้บันทึกข่าว `ebebd5f` ล่าสุด):

```bash
cd ~/public_html/itech27
git pull origin main && npm run build && cp -r public .next/standalone/ && cp -r .next/static .next/standalone/.next/ && sudo systemctl restart itech27.service
```

คำสั่งตรวจสอบสถานะและดู Log ย้อนหลังเมื่อต้องการตรวจเช็กปัญหา:
```bash
# ดูสถานะเซอร์วิส
sudo systemctl status itech27.service apache2

# ดู Log ของ Next.js แบบเรียลไทม์ (กด Ctrl+C เพื่อออก)
sudo journalctl -u itech27.service -f

# ดู Log คำขอที่วิ่งผ่าน Apache2
sudo tail -n 30 /var/log/apache2/other_vhosts_access.log
```
