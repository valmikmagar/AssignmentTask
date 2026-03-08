@echo off
cd /d D:\AssignmentTask
git init
git remote add origin https://github.com/valmikmagar/AssignmentTask.git
git branch -M master
git add .
git commit -m "Initial commit - Full Stack Auth with RBAC"
git push -u origin master
