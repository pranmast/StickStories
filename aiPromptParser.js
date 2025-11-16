// Simple prompt → actions
async function parsePrompt(text){
 text=text.toLowerCase();
 let actions=[];
 if(text.includes("kiss")) actions.push("kiss");
 if(text.includes("hug")) actions.push("hug");
 if(text.includes("fight")) actions.push("fight");
 if(text.includes("dance")) actions.push("dance");
 if(text.includes("lift")) actions.push("lift");
 if(actions.length===0) actions.push("idle");
 return actions;
}
