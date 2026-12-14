pipeline{
    agent any;
    
    stages{
        stage("Code"){
            steps{
                echo "this is code phase"
                git url: "https://github.com/Sushil1234567/InternshipTask02.git" , branch: "main"
            }
            
        }
        stage("Install Dependency"){
            steps{
                echo "this is for installing dependencies"
                sh "npm ci"
            }
            
        }
        stage("Test"){
            steps{
                echo "this is testing phase"
                sh "npm test"
            }
        }
        stage("Build"){
            steps{
                echo "this is build phase"
                sh "docker build -t demoapp:v1 ."
           }
       }        
       stage("Deploy"){
            steps{
                echo "this is deploy phase"
                sh "docker stop demoapp || true"
                sh "docker rm demoapp || true"
                sh "docker run -d -p 3000:3000 --name demoapp demoapp:v1"
               
            }
        }
    }
}
