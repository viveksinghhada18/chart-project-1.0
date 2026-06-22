let csv=[];
let timestamps=[];

const fileInput=document.getElementById("csvFile");

fileInput.addEventListener("change" ,function(e){
    
    const file=e.target.files[0];

    Papa.parse(file,{
        header: true,
        skipEmptyLines : true,

        complete : function(results){
            csv=results.data;
            timestamps=csv.map( row => row.ts_epoch)
            const P0A=csv.map( row=>Number(row.P0A));
            const P0B=csv.map( row=>Number(row.P0B));

            const P1A=csv.map( row=>Number(row.P1A));
            const P1B=csv.map( row=>Number(row.P1B));
            
            const P2A=csv.map( row=>Number(row.P2A));
            const P2B=csv.map( row=>Number(row.P2B));

            const P3A=csv.map( row=>Number(row.P3A));
            const P3B=csv.map( row=>Number(row.P3B));

            const P4A=csv.map( row=>Number(row.P4A));
            const P4B=csv.map( row=>Number(row.P4B));

            const P5A=csv.map( row=>Number(row.P5A));
            const P5B=csv.map( row=>Number(row.P5B));

            const P6A=csv.map( row=>Number(row.P6A));
            const P6B=csv.map( row=>Number(row.P6B));

            const P7A=csv.map( row=>Number(row.P7A));
            const P7B=csv.map( row=>Number(row.P7B));

            const P8A=csv.map( row=>Number(row.P8A));
            const P8B=csv.map( row=>Number(row.P8B));

            const P9A=csv.map( row=>Number(row.P9A));
            const P9B=csv.map( row=>Number(row.P9B));

            const P10A=csv.map( row=>Number(row.P10A));
            const P10B=csv.map( row=>Number(row.P10B));

            drawChart0(timestamps, P0A,P0B);
            drawChart1(timestamps, P1A,P1B);
            drawChart2(timestamps, P2A,P2B);
            drawChart3(timestamps, P3A,P3B);
            drawChart4(timestamps, P4A,P4B);
            drawChart5(timestamps, P5A,P5B);
            drawChart6(timestamps, P6A,P6B);
            drawChart7(timestamps, P7A,P7B);
            drawChart8(timestamps, P8A,P8B);
            drawChart9(timestamps, P9A,P9B);
            drawChart10(timestamps, P10A,P10B);
        }
    });

    function drawChart0(timestamp,values1,values2){
          const ctx = document.getElementById("myChart0");

    new Chart(ctx, {
        type: "line",

        data: {
            labels: timestamps,   // X-axis

            datasets: [
                {
                label: "P0A",
                data: values1,     // Y-axis
                borderWidth: 2
            },
            {
                label: "P0B",
                data: values2,
                borderWidth: 2
            }
        ]
         },

            options: {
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
     function drawChart1(timestamp,values1,values2){
          const ctx = document.getElementById("myChart1");

    new Chart(ctx, {
        type: "line",

        data: {
            labels: timestamps,   // X-axis

            datasets: [
                {
                label: "P1A",
                data: values1,     // Y-axis
                borderWidth: 2
            },
            {
                label: "P1B",
                data: values2,
                borderWidth: 2
            }
        ]
         },

            options: {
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
    } function drawChart2(timestamp,values1,values2){
          const ctx = document.getElementById("myChart2");

    new Chart(ctx, {
        type: "line",

        data: {
            labels: timestamps,   // X-axis

            datasets: [
                {
                label: "P2A",
                data: values1,     // Y-axis
                borderWidth: 2
            },
            {
                label: "P2B",
                data: values2,
                borderWidth: 2
            }
        ]
         },

            options: {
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
    } function drawChart10(timestamp,values1,values2){
          const ctx = document.getElementById("myChart10");

    new Chart(ctx, {
        type: "line",

        data: {
            labels: timestamps,   // X-axis

            datasets: [
                {
                label: "P10A",
                data: values1,     // Y-axis
                borderWidth: 2
            },
            {
                label: "P10B",
                data: values2,
                borderWidth: 2
            }
        ]
         },

            options: {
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
    } function drawChart3(timestamp,values1,values2){
          const ctx = document.getElementById("myChart3");

    new Chart(ctx, {
        type: "line",

        data: {
            labels: timestamps,   // X-axis

            datasets: [
                {
                label: "P3A",
                data: values1,     // Y-axis
                borderWidth: 2
            },
            {
                label: "P3B",
                data: values2,
                borderWidth: 2
            }
        ]
         },

            options: {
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
    } function drawChart4(timestamp,values1,values2){
          const ctx = document.getElementById("myChart4");

    new Chart(ctx, {
        type: "line",

        data: {
            labels: timestamps,   // X-axis

            datasets: [
                {
                label: "P4A",
                data: values1,     // Y-axis
                borderWidth: 2
            },
            {
                label: "P4B",
                data: values2,
                borderWidth: 2
            }
        ]
         },

            options: {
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
    } function drawChart5(timestamp,values1,values2){
          const ctx = document.getElementById("myChart5");

    new Chart(ctx, {
        type: "line",

        data: {
            labels: timestamps,   // X-axis

            datasets: [
                {
                label: "P5A",
                data: values1,     // Y-axis
                borderWidth: 2
            },
            {
                label: "P5B",
                data: values2,
                borderWidth: 2
            }
        ]
         },

            options: {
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
    } function drawChart6(timestamp,values1,values2){
          const ctx = document.getElementById("myChart6");

    new Chart(ctx, {
        type: "line",

        data: {
            labels: timestamps,   // X-axis

            datasets: [
                {
                label: "P6A",
                data: values1,     // Y-axis
                borderWidth: 2
            },
            {
                label: "P6B",
                data: values2,
                borderWidth: 2
            }
        ]
         },

            options: {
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
    } function drawChart7(timestamp,values1,values2){
          const ctx = document.getElementById("myChart7");

    new Chart(ctx, {
        type: "line",

        data: {
            labels: timestamps,   // X-axis

            datasets: [
                {
                label: "P7A",
                data: values1,     // Y-axis
                borderWidth: 2
            },
            {
                label: "P7B",
                data: values2,
                borderWidth: 2
            }
        ]
         },

            options: {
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
    } function drawChart8(timestamp,values1,values2){
          const ctx = document.getElementById("myChart8");

    new Chart(ctx, {
        type: "line",

        data: {
            labels: timestamps,   // X-axis

            datasets: [
                {
                label: "P8A",
                data: values1,     // Y-axis
                borderWidth: 2
            },
            {
                label: "P8B",
                data: values2,
                borderWidth: 2
            }
        ]
         },

            options: {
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
    } function drawChart9(timestamp,values1,values2){
          const ctx = document.getElementById("myChart9");

    new Chart(ctx, {
        type: "line",

        data: {
            labels: timestamps,   // X-axis

            datasets: [
                {
                label: "P9A",
                data: values1,     // Y-axis
                borderWidth: 2
            },
            {
                label: "P9B",
                data: values2,
                borderWidth: 2
            }
        ]
         },

            options: {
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
});