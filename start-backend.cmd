@echo off
rem Starts the Spring Boot backend on http://localhost:8080
setlocal
cd /d "%~dp0backend"

rem The backend needs Java 21. Use JDK 21 if it is installed in the default place.
if exist "C:\Program Files\Java\jdk-21\bin\java.exe" set "JAVA_HOME=C:\Program Files\Java\jdk-21"
if not defined JAVA_HOME (
  echo JAVA_HOME is not set. Please install JDK 21 and set JAVA_HOME.
  exit /b 1
)
set "PATH=%JAVA_HOME%\bin;%PATH%"

echo.
echo  ITU Cafe backend  -  http://localhost:8080
echo  H2 console        -  http://localhost:8080/h2-console  (JDBC URL: jdbc:h2:mem:itucafe, user: sa, no password)
echo  JAVA_HOME         -  %JAVA_HOME%
echo.

call "%~dp0backend\mvnw.cmd" spring-boot:run
