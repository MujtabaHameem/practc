async function hello() {
    let HyderabadWeather = new Promise((resolve, reject) => {
            setTimeout(() => {
                    resolve("27 Deg")
            }, 2000)
    })

    let KarachiWeather = new Promise((resolve, reject) => {
            setTimeout(() => {
                    resolve("21 Deg")
            }, 5000)
    })

    // HyderabadWeather.then(alert)
    // KarachiWeather.then(alert)
    console.log("Fetching Hyderabad Weather Please wait ...")
    let HyderabadW = await HyderabadWeather
    console.log("Fetched Hyderabad Weather: " + HyderabadW)

    console.log("Fetching Karachi Weather Please wait ...")
    let KarachiW = await KarachiWeather
    console.log("Fetched Karachi Weather: " + KarachiW)
    return [HyderabadW, KarachiW]
}


// const hello2 = () => {
//     console.log("Hey I am hello2 and I am waiting ")
// }
// let a = hello()
// let b = hello2()


const hello2 = async () => {
    console.log("Hey I am hello2 and I am waiting ")
}

const main = async () => {
    console.log("Welcome to weather control room")
    let a = await hello()
    let b = await hello2()

}
main()

// console.log("Data is being fetched, please wait ...");
// console.log("Fetching data from the server ...");
// setTimeout(() => {
//     console.log("Data fetched successfully, processing ...");
// }, 3000);
// console.log("Data processed successfully, ready to display ...");