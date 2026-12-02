# employee-crud
ReactJS Application for Learning!
=======
## Employee CRUD

Install Node.js 22 LTS or newer supported LTS. Open this folder in IntelliJ or VS Code.

```powershell
npm install
npm run dev
```
Open the URL printed in the terminal (usually http://localhost:5173).

Test add, edit, delete and refresh persistence. Run `npm run build` to type-check and build, then `npm run preview` to preview the build. Stop the server with Ctrl+C.

Uses React, TypeScript, Vite and browser localStorage. No backend or database. Use fictional employee data. Dependencies are installed separately. Runtime build not verified in the generation environment.


## Backend - Spring Boot Microservices 

```Repo URL: 
         https://github.com/randjithkumar/react_spring_employee_service/tree/main/employee-service
```

## Generate the Bundle Report
```
        npm install -D rollup-plugin-visualizer
        npm run build
        Start-Process ".\bundle-stats.html"
```