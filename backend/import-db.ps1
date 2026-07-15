& 'C:\Program Files\MySQL\MySQL Server 8.4\bin\mysql.exe' `
  -h 127.0.0.1 `
  -P 3306 `
  -u root `
  --execute="SOURCE $PSScriptRoot/database/uniconnect_db.sql"
