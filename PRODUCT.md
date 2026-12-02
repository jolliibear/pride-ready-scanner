# Pride Ready Scanner

> ให้ AI ที่คุณใช้ช่วยทบทวนความพร้อมของธุรกิจต่อคน LGBTQ+ จากเว็บไซต์และเอกสารที่มีอยู่

Pride Ready Scanner helps your chosen AI review LGBTQ+ business readiness from existing websites and documents, linking findings to evidence and proposing practical next actions.

Canonical page: https://pride-ready-scanner-intelligence.jollibear.chatgpt.site/ai
Maintainer: Pride Ready Asia Co., Ltd.
Version: 1.14.0
Updated: 2026-12-02
Release: private preview

## What it does

Pride Ready Scanner นำวิธีทำงานและความรู้เรื่อง LGBTQ+ ไปใช้ใน AI ของคุณ เพื่อทบทวนเว็บไซต์ นโยบาย และเอกสารบริการ เชื่อมข้อค้นพบกับหลักฐาน ระบุสิ่งที่ยังต้องตรวจ และเสนอสิ่งที่ทีมควรปรับปรุงพร้อมผู้รับผิดชอบและวิธีตรวจผล

The portable package contains 4 Skills and 29 knowledge modules. Your selected AI host supplies the model and source-reading tools. The local MCP runtime supplies bundled guidance and validation tools.

- **เริ่มจากข้อมูลที่มี:** ใช้เว็บไซต์สาธารณะหรือเอกสารที่คุณมีสิทธิ์ใช้ โดย AI ต้องระบุว่าตนอ่านส่วนใดได้จริง
- **เห็นที่มาของข้อค้นพบ:** แยกข้อค้นพบที่มีหลักฐาน สิ่งที่ยังไม่ทราบ และข้อเสนอ พร้อมเชื่อมกลับไปยังแหล่งข้อมูล
- **นำไปปรับปรุงงาน:** เสนอข้อความหรือขั้นตอนที่ควรปรับ ผู้รับผิดชอบที่เสนอ และวิธีตรวจว่าการแก้ไขได้ผล
- **ทำงานต่อใน AI ของคุณ:** ใช้ความรู้และวิธีทำงานชุดเดียวกันในแอปที่รองรับปลั๊กอิน Skills หรือ MCP และส่งออกงานที่มีสิทธิ์เข้าถึงเป็น Markdown

## How to use it

1. **เลือกเว็บไซต์หรือเอกสาร:** เริ่มจากข้อมูลของธุรกิจที่มีอยู่ เลือกขอบเขตลูกค้าและบริการ บุคลากรและสถานที่ทำงาน หรือทั้งสองด้าน
2. **ติดตั้งใน AI ที่ใช้:** สมัครสมาชิกและเลือกแพ็กเกจที่บัญชีมีสิทธิ์ดาวน์โหลด จากนั้นติดตั้งผ่านช่องทางที่แอปรองรับ
3. **ให้ AI ทบทวนหลักฐาน:** ส่งแหล่งข้อมูลให้ AI ใช้คู่มือ Pride Ready และถามเพิ่มเติมเฉพาะข้อมูลที่มีผลต่อข้อสรุปหรือขั้นตอนถัดไป
4. **ตรวจข้อเสนอแล้วนำไปทำ:** ทีมตรวจข้อค้นพบและข้อเสนอ กำหนดเจ้าของงาน และใช้หลักฐานติดตามผล การส่งกลับให้ทีม Pride Ready รีวิวเป็นขั้นตอนแยกต่างหาก

## Supported installation formats

### Claude Code

- Format: Native plugin + local MCP
- Setup: แตกไฟล์ Portable plugin แล้วเปิดด้วย claude --plugin-dir ./pride-ready-scanner
- Requirements: Claude Code ที่รองรับปลั๊กอินและ Python 3.10 ขึ้นไปสำหรับเครื่องมือ local MCP
- Verification: ทดสอบไฟล์ตั้งค่าและการเริ่ม MCP จากแพ็กเกจจริงแล้ว ยังไม่ได้ทดสอบการติดตั้งผ่านแอปครบวงจร

### Gemini CLI

- Format: Gemini extension + local MCP
- Setup: แตกไฟล์ Portable plugin แล้วใช้ gemini extensions install ./pride-ready-scanner
- Requirements: Gemini CLI ที่รองรับ extensions และ Python 3.10 ขึ้นไปสำหรับเครื่องมือ local MCP
- Verification: ทดสอบไฟล์ตั้งค่าและการเริ่ม MCP จากแพ็กเกจจริงแล้ว ยังไม่ได้ทดสอบการติดตั้งผ่านแอปครบวงจร

### แอปที่รองรับ Agent Plugins 1.0

- Format: Agent Plugins package
- Setup: ใช้ขั้นตอนติดตั้งปลั๊กอินของแอป โดยเก็บโฟลเดอร์ skills และ runtime ไว้ครบ
- Requirements: แอปที่รองรับรูปแบบนี้และ local stdio MCP; วิธีติดตั้งขึ้นกับแอปและนโยบายผู้ดูแล
- Verification: ทดสอบไฟล์ตั้งค่าและการเริ่ม MCP จากแพ็กเกจจริงแล้ว ยังไม่ได้ทดสอบการติดตั้งผ่านแอปครบวงจร

### แอปอื่นที่รองรับ local MCP

- Format: Python stdio MCP server
- Setup: ใช้ python3 pride-ready-scanner/runtime/configure.py เพื่อสร้างการตั้งค่าที่อ้างถึงไฟล์บนเครื่องของคุณ
- Requirements: Python 3.10 ขึ้นไปและแอปที่รองรับ local stdio MCP; ตัวช่วยพิมพ์การตั้งค่าและไม่เขียนทับการตั้งค่าเดิม
- Verification: ทดสอบโปรเซส MCP จริงและเครื่องมือตรวจรายงานแล้ว การเชื่อมต่อขึ้นกับแอปที่ใช้

### Claude ที่เปิดใช้ Custom Skills

- Format: Claude Skill ZIP
- Setup: อัปโหลดไฟล์ Claude Skill ZIP โดยเฉพาะในหน้าจัดการ Skills ของ Claude
- Requirements: บัญชีและแอปที่เปิดใช้ Custom Skills; เปิด code execution ตามที่แอปกำหนด
- Verification: ตรวจโครงสร้าง ZIP และไฟล์อ้างอิงแล้ว ยังไม่ได้ทดสอบการติดตั้งผ่านแอปครบวงจร

## Local tools

- `pride_ready_list_knowledge`: ค้นหัวข้อความรู้ที่เกี่ยวข้องในแพ็กเกจ
- `pride_ready_read_reference`: อ่านส่วนที่กำหนดของคู่มือหรือ schema ที่อยู่ในแพ็กเกจ
- `pride_ready_validate_scan`: ตรวจโครงสร้างรายงานและคำอ้างเทียบกับข้อความต้นทางที่ส่งให้ตรวจ

## Access, scope and current limits

- รุ่น 1.14.0 อยู่ใน private preview: สมัครสมาชิกก่อนดาวน์โหลดแพ็กเกจทางการและส่งออกคำขอสแกนหรือรายงานเป็น Markdown การดาวน์โหลดปลั๊กอินต้องอยู่ในสิทธิ์ preview ของบัญชีด้วย ส่วนเอกสารผลิตภัณฑ์สาธารณะอ่านได้โดยไม่สมัครสมาชิก
- เว็บใช้ Sign in with ChatGPT ในระบบบัญชีปัจจุบัน ส่วน AI ที่ใช้ทำงานหลังติดตั้งเลือกได้แยกกัน
- ตัว Portable core ใช้โมเดลและเครื่องมืออ่านแหล่งข้อมูลของ AI host ไม่ต้องเพิ่ม model API key ของค่ายอื่น และทำงานหลักได้โดยไม่เชื่อมกล่องรับรายงานส่วนกลาง
- local MCP server ไม่ดึงเว็บไซต์เองและไม่อ่านไฟล์ใดก็ได้บนเครื่อง AI host เป็นผู้เปิดแหล่งข้อมูลที่ผู้ใช้ให้และส่งข้อมูลที่เลือกไปตรวจ
- การวิเคราะห์จริงเกิดใน AI host ที่ผู้ใช้เลือก เว็บไซต์นี้อธิบายผลิตภัณฑ์ จัดการบัญชีและการดาวน์โหลด และรับเฉพาะรายงานที่ผู้ใช้เลือกส่ง ตัวอย่างบนหน้าเว็บเป็นข้อมูลสมมติ ไม่ใช่การสแกนสด
- นโยบายการประมวลผลและจัดเก็บข้อมูลของ AI host เป็นของผู้ให้บริการนั้น การทำงานใน AI ของผู้ใช้ไม่ได้หมายความว่าข้อมูลอยู่บนเครื่องหรือไม่ส่งผ่านคลาวด์
- บริการส่งรายงาน รับใบรับเรื่อง และอีเมลยังใช้บัญชี สิทธิ์ และความยินยอมของบริการเดิม การยืนยันตัวตนบริการส่วนกลางจากแอปต่างค่ายยังไม่ได้ทดสอบครบ และไม่ได้เปิด remote connection อัตโนมัติ
- เว็บแชตทั่วไปของแต่ละค่ายอาจไม่รับปลั๊กอิน Skills หรือ local MCP ต้องใช้รูปแบบที่แอปนั้นรองรับ
- ผลสแกนเป็นข้อค้นพบและข้อเสนอจากข้อมูลที่เข้าถึงได้ ไม่ใช่ใบรับรองหรือการรับประกันการปฏิบัติตามกฎหมาย และไม่มีคะแนนรับรองผลอัตโนมัติ
- ขอบเขตลูกค้าและบริการกับขอบเขตบุคลากรและสถานที่ทำงานต้องแยกหลักฐานและข้อสรุป ไม่ถือว่าผลในด้านหนึ่งยืนยันความพร้อมอีกด้านหนึ่ง
- ผ่านการทดสอบแพ็กเกจ ตัวเชื่อม MCP และเครื่องมือตรวจจริงแล้ว แต่ยังไม่ได้ทดสอบการติดตั้งและใช้งานผ่านหน้าจอของทุกแอปครบวงจร

## Official links

- [Product and AI information](https://pride-ready-scanner-intelligence.jollibear.chatgpt.site/ai)
- [Account and available downloads](https://pride-ready-scanner-intelligence.jollibear.chatgpt.site/start)
- [Public machine-readable description](https://pride-ready-scanner-intelligence.jollibear.chatgpt.site/ai.json)
- [Documentation index](https://pride-ready-scanner-intelligence.jollibear.chatgpt.site/llms.txt)
- [GitHub documentation](https://github.com/jolliibear/pride-ready-scanner)

Public documentation does not grant access to the private preview or change the license of downloaded packages. Customer documents, saved reports and account data are not included here.
