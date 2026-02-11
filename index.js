require('dotenv').config()
// console.log(process.env)


// console.log("Now i am learning backend development\n");
const express = require('express')

const app = express()
const port = 4000

const githubDATA = {
  "login": "ArpitAI-007",
  "id": 201741409,
  "node_id": "U_kgDODAZUYQ",
  "avatar_url": "https://avatars.githubusercontent.com/u/201741409?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/ArpitAI-007",
  "html_url": "https://github.com/ArpitAI-007",
  "followers_url": "https://api.github.com/users/ArpitAI-007/followers",
  "following_url": "https://api.github.com/users/ArpitAI-007/following{/other_user}",
  "gists_url": "https://api.github.com/users/ArpitAI-007/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/ArpitAI-007/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/ArpitAI-007/subscriptions",
  "organizations_url": "https://api.github.com/users/ArpitAI-007/orgs",
  "repos_url": "https://api.github.com/users/ArpitAI-007/repos",
  "events_url": "https://api.github.com/users/ArpitAI-007/events{/privacy}",
  "received_events_url": "https://api.github.com/users/ArpitAI-007/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": null,
  "company": null,
  "blog": "",
  "location": null,
  "email": null,
  "hireable": null,
  "bio": null,
  "twitter_username": null,
  "public_repos": 14,
  "public_gists": 0,
  "followers": 0,
  "following": 0,
  "created_at": "2025-03-04T11:20:36Z",
  "updated_at": "2025-12-04T17:59:04Z"
}
// If there is a port defined in an env file than this port number doesn't matters
  
app.get('/', (req, res) => {
  res.send('Hello World!! My name is Arpit Pathak')
  
})
app.get('/arpit', (req,res) => {
    res.send("Now i am creating a different route")
}) 

app.get('/login' , (req,res) => {
    res.send("<h1><marquee>You have successfully LoggedIn into animeworld Daatebayoo..!!</marquee></h1>")
})

app.get('/github' , (req,res) => {
  res.json(githubDATA)
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${process.env.PORT}`)
})

// app.listen(process.env.PORT, () =>{
//     console.log(`We are currently listening through port number ${port}`);
    
// })




