document.addEventListener("DOMContentLoaded", function(){
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   
const searchButton= document.getElementById("search-btn");
const usernameInput = document.getElementById("user-input");
const statsContainer = document.querySelector(".stats-container");
const easyProgressCircle = document.querySelector(".easy-progress");
const mediumProgressCircle = document.querySelector(".medium-progress");
const hardprogressCircle = document.querySelector(".hard-progress");
const easyLabel = document.getElementById("easy-label");
const mediumLabel = document.getElementById("medium-label");
const hardLabel = document.getElementById("hard-label");
const cardStatsContainer = document.querySelector(".stats-cards");}
)
// return true or faklse based on the regular expression
function validateUsername(username){
    if(username.trim() === ""){
        alert("username should not be empty");
        return false;
    }

    const regx = /^[a-zA-Z0-9_]{1,15}$/;
    const isMatching = regx.test(username);
    if(!isMatching){
        alert("invalid username");
       }
       return isMatching;
}

async function fetchUserDetails(username){}
    try{

        searchButton.textContent = "Searching.......";
        searchButton.disabled = true;
        statsContainer.classList.add("hidden");
        // const responce = await fetch(url);
        const proxyUrl = 'https://cors-anywhere.herokuapp.com/'
        const targetUrl = 'https://leetcode.com/grapgql/';

        const myHeaders = new Headers();
        myHeaders.append["content-type", "application/json"];

        const grapgql = JSON.stringify({
        Query: "\n Query userSessionProgress($username: String!)  { \n allQuestionsCount {\n difficulty\n count\n  }\n matchedUser(username: $username) {\n submitStates {\n acSubmissionNum{\n  difficultyculty\n count\n    submissions\n    } \n totalsubmissionNum {\n  difficulty\n  count\n submissions\n   }\n   }\n  }\n     ",
        variables: { "username": '${username}' }
        })
        const requestOptions = {
            method:"POST",
            headers: myheaders,
            body: graphql,
            redirect:"follow"
        };
        const responce = await fetch(proxyurl+targetUrl, requestOptions);
          if(!responce.ok){
            throw new Error("unavle to fetch user details");

        }
    

        
       
        const parseData = await response.json();
        console.log("logging data:",parseData);
        displayUserData(parseData);


      }
      catch(error){
        statsContainer.innerHTML = '<p>No Data Found</p>'

      }
      finally{
        searchButton.textContent = "Search";
        searchButton.disabled = false;
      }


function updateprogress(solved,total,label,circle)  {
const progressDegree = (solved/total)*100;
circle.style.setProperty("--progress-degree", '${progressDegree}%');
label.textContent = '${solved}/${total}';


}



function displayUserdata(parseData){
    const totalQues = parsedData.data.allQuestionsCount[0].count;
    const totaleasyQues = parsedData.data.allQuestionsCount[1].count;
    const totalmediumQues = parsedData.data.allQuestionsCount[2].count;
    const totalHardQues = parsedData.data.allQuestionsCount[3].count;

    const solvedTotalQues = parsedData.data.matchedUser.submitstats.
    acsubmissionNum[0].count;
    const solvedTotaleasyQues = parsedData.data.matchedUser.submitstats.
    acsubmissionNum[1].count;
    const solvedTotalmediumQues = parsedData.data.matchedUser.submitstats.
    acsubmissionNum[2].count;
    const solvedTotalHardQues = parsedData.data.matchedUser.submitstats.
    acsubmissionNum[3].count;

    updateprogress(solvedTotaleasyQues.totalEasyQues,easyLabel,easyprogressCircle);
    updateprogress(solvedTotalmediumQues.totalmediumQues,mediumLabel, mediumprogressCircle);
    updateprogress(solvedTotalHardQues.totalHardQues, HardLabel,HardprogressCircle);

    const cardData = [
        {label: "Overall Submissions" , value:parseData.
            data.matchedUser.submitStates.totalsubmissionNum[0].
            submissions},
            {label: "Overall Easy Submissions" , value:parseData.
            data.matchedUser.submitStates.totalsubmissionNum[1].
            submissions},
            {label: "Overall   Medium  Submissions" , value:parseData.
            data.matchedUser.submitStates.totalsubmissionNum[2].
            submissions},
            {label: "Overall   Hard  Submissions" , value:parseData.
            data.matchedUser.submitStates.totalsubmissionNum[3].
            submissions},
    ];

    console.log("card ka data:" , cardData);

   

}
searchButton.addEventListener('click', function(){
    const username = usernameInput.Value;
    console.log("loggin username: " ,username);
    if(validateUsername(username)){
        fetchUserDetails(username);

    }

})







