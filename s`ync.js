function register()
{
    console.log("register here");
}
function login()
{
    console.log("login here");
}
function getdata()
{
    waitfordelay(4000);
    console.log("fetch data");
}
function display_data()
{
    waitfordelay(6000);
    console.log("display data");
}
function waitfordelay(delay)
{
const mt=Date.now()+delay;
while(Data.now()<mt)
{
      
}
}
register{
    ()=>{
        login(
            ()=>{
                getdata{
                    
                }

            }
        )
    }
}
//event loop=>
// register();
// login();     
// getdata();
// display_data();
// console.log("call another application");