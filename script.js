let csv=[];
let timestamps=[];
let chart ={};

const fileInput=document.getElementById("csvFile");

fileInput.addEventListener("change" ,function(e){
    
    const file=e.target.files[0];

    Papa.parse(file,{
        header: true,
        skipEmptyLines : true,

        complete : function(results){
            csv=results.data;
                 document.getElementById("status").textContent =
                    `Loaded: ${file.name} ✅`;
            if(results.errors.length){
                 console.log(results.errors);
            }
            timestamps=csv.map( row => row.ts_epoch)
            for(let i=0;i<=10;i++){
                let value1=csv.map(row=>Number(row[`P${i}A`])|| 0);
                let value2=csv.map(row=>Number(row[`P${i}B`])|| 0);
                drawChart(`myChart${i}`,`P${i}A`,`P${i}B`,value1,value2)
            }
        }
    });
});
 function drawChart(chartId,lable1,lable2,value1,value2){
        const ctx=document.getElementById(chartId);
        if(chart[chartId]){
            chart[chartId].destroy();
        }

        chart[chartId]=new Chart(ctx,{
            type :"line",
            data:{
                labels : timestamps,
                datasets: [
                    {
                        label:lable1,
                        data: value1,
                        borderWidth : 2
                    },
                    {
                        label:lable2,
                        data: value2,
                        borderWidth : 2
                    }
                ]
            },
            options :{
                responsive: true,
                maintainAspectRatio: false,
                 scales: {
                 x: {
                    title: {
                         display: true,
                         text: "Time"
                    }
                },

                 y: {
                    title: {
                        display: true,
                          text: 'Temperature (°C)'
                    }   
                }
            }
            }
        });
   }