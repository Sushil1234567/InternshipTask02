# InternshipTask02
This repo is for Jenkins pipeline to automate the process of build &amp; deploy an application

**Steps Performed**
- Used a NodeJs based application 
- Created a Jenkins pipeline and linked the git repo to it.
- Added the steps to Fetch -> Install -> Test -> Build -> Deploy
- Initially build and ran the pipeline on Jenkins platform manually
- Added the Jenkinsfile to the repo to implement Pipeline as Code & to avoid manual configuration inside the Jenkins web UI.
- Configured Jenkins to trigger the pipeline on each code commit by using github web-hooks & changing the build trigger to GITScm polling
- Tested the pipeline by pushing multiple changes and checking the Jenkins dashboard (attached screenshot)

**Note:** Used the same NodeJs demo-app that was used to build the pipeline using Github-Actions in Task01.
