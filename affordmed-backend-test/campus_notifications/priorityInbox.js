const logger = require("../logger");
logger.info("Priority inbox started");
const notifications = [
{id:1,type:"Result",message:"Mid Sem",time:"2026-04-22 17:51:30"},
{id:2,type:"Placement",message:"TCS Hiring",time:"2026-04-22 17:51:18"},
{id:3,type:"Event",message:"Farewell",time:"2026-04-22 17:51:06"},
{id:4,type:"Placement",message:"Infosys Drive",time:"2026-04-22 17:52:00"},
{id:5,type:"Result",message:"Project Review",time:"2026-04-22 17:50:42"}
];

const weight = {
Placement:3,
Result:2,
Event:1
};

notifications.sort((a,b)=>{
if(weight[b.type] !== weight[a.type]){
return weight[b.type] - weight[a.type];
}
return new Date(b.time) - new Date(a.time);
});

const top10 = notifications.slice(0,10);

console.log("Top Priority Notifications:");
console.log(top10);
logger.info("Priority inbox generated");