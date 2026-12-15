# ลบไฟล์ที่ไม่ได้ใช้แล้ว (ระบบร้านอาหาร/คิวเก่า + หน้า demo ของเทมเพลต Materio + ไฟล์ log/export ของ emulator)
# วิธีใช้: คลิกขวา > Run with PowerShell  หรือ  powershell -ExecutionPolicy Bypass -File cleanup.ps1
Set-Location -LiteralPath $PSScriptRoot

$targets = @(
  # หน้าที่ไม่ใช้ (โต๊ะ/คิว/เมนูอาหาร/หน้าว่าง/หน้า demo)
  'src/pages/tables.vue', 'src/pages/queue.vue', 'src/pages/menu.vue', 'src/pages/stock.vue',
  'src/pages/income.vue', 'src/pages/expend.vue', 'src/pages/users.vue', 'src/pages/setting.vue',
  'src/pages/card-basic.vue', 'src/pages/carts.vue', 'src/pages/form-layouts.vue', 'src/pages/icons.vue',
  'src/pages/typography.vue', 'src/pages/account-settings.vue',
  # store / component ที่ผูกกับระบบร้านอาหาร
  'src/store/queue.js', 'src/store/table.js',
  'src/components/cards', 'src/components/dialogs', 'src/components/UpgradeToPro.vue',
  'src/apis/ComputeValidation.js',
  # views demo ของเทมเพลต + ไฟล์ซ้ำ
  'src/views/Cart.vue', 'src/views/dashboard', 'src/views/pages', 'src/views/user-interface',
  # layout component ที่ไม่ได้ใช้ / ไฟล์ว่าง
  'src/layouts/components/NavItems.vue', 'src/layouts/components/NavbarPart.vue',
  'src/layouts/components/Userlayouts.vue',
  # log + export เก่าของ Firebase emulator (ข้อมูลจริงอยู่ใน ./db)
  'database-debug.log', 'firestore-debug.log', 'ui-debug.log'
)

foreach ($t in $targets) {
  if (Test-Path -LiteralPath $t) {
    Remove-Item -LiteralPath $t -Recurse -Force
    Write-Host "deleted  $t"
  }
}
Get-ChildItem -Directory -Filter 'firebase-export-*' | ForEach-Object {
  Remove-Item -LiteralPath $_.FullName -Recurse -Force
  Write-Host "deleted  $($_.Name)"
}

Write-Host "`nเสร็จแล้ว ต่อไปรัน: npm install  (เพื่อเอา tailwind/daisyui ที่ไม่ได้ใช้ออก)"
Remove-Item -LiteralPath $PSCommandPath -Force
