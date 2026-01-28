import userEndpoints from "./api/endpoints/userEndpoints.js";
import {useEffect} from "react";

export default function App() {


    useEffect(() => {

        const makeApiCall = async () => {
            const {accessToken} = (await userEndpoints.login({
                username: "emilys",
                password: "emilyspass",
            })).data
            localStorage.setItem("token", accessToken)
            /*   const res = (await userEndpoints.getAllUsers({
                   skip: 2, limit: 2, select: "firstName,age"
               })).data
             */
            // const res2 = (await userEndpoints.getAuthenticatedUser({})).data;
            // console.log(res2)
            // console.log(await userEndpoints.getUserById(res2.id))


            /*console.log(await userEndpoints.getUsersBySearchQuery({
                limit: 1, skip: 1, q: "John", select: "age"
            }))*/
            /*console.log(await userEndpoints.filterByKeyAndValue({
                key: "hair.color",
                value: "Brown",
                limit: 2,
                skip: 2,
                select: "firstName,age,hair"
                ,
            }))*/

            /*console.log(await userEndpoints.sortAndOrderUsers({
                sortBy: "firstName",
                order: "asc",
            }))*/
            // console.log(await userEndpoints.getCartSById(6, {}))
            // console.log(await userEndpoints.getPostsById(6, {}))
            // console.log(await userEndpoints.getTodosById(6, {}))
            // console.log(await userEndpoints.getTodosById(6, {}))
            /*console.log(await userEndpoints.addNewUserToDatabase({

                    "firstName": "Arjun",
                    "lastName": "Kumar",
                    "maidenName": "Reddy",
                    "age": 27,
                    "gender": "male",
                    "email": "arjun.kumar@example.com",
                    "phone": "+91 98765-43210",
                    "username": "arjunk",
                    "password": "arjunSecurePass123",
                    "birthDate": "1998-04-15",
                    "image": "https://dummyjson.com/icon/arjunk/128",
                    "bloodGroup": "B+",
                    "height": 178.5,
                    "weight": 72.3,
                    "eyeColor": "Brown",
                    "hair": {
                        "color": "Black",
                        "type": "Straight"
                    },
                    "ip": "192.168.1.25",
                    "address": {
                        "address": "12-34 MG Road",
                        "city": "Vijayawada",
                        "state": "Andhra Pradesh",
                        "stateCode": "AP",
                        "postalCode": "520001",
                        "coordinates": {
                            "lat": 16.5062,
                            "lng": 80.6480
                        },
                        "country": "India"
                    },
                    "macAddress": "00:1A:2B:3C:4D:5E",
                    "university": "Jawaharlal Nehru Technological University, Kakinada",
                    "bank": {
                        "cardExpire": "11/29",
                        "cardNumber": "4111111111111111",
                        "cardType": "Visa",
                        "currency": "INR",
                        "iban": "IN12JNTU0000001234567890"
                    },
                    "company": {
                        "department": "Engineering",
                        "name": "Novus Web Labs",
                        "title": "Frontend Developer",
                        "address": {
                            "address": "Plot 21, Tech Park",
                            "city": "Hyderabad",
                            "state": "Telangana",
                            "stateCode": "TG",
                            "postalCode": "500081",
                            "coordinates": {
                                "lat": 17.4483,
                                "lng": 78.3915
                            },
                            "country": "India"
                        }
                    },
                    "ein": "123-456",
                    "ssn": "900-123-456",
                    "userAgent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/121.0.0.0 Safari/537.36",
                    "crypto": {
                        "coin": "Ethereum",
                        "wallet": "0x1234567890abcdef1234567890abcdef12345678",
                        "network": "Ethereum (ERC20)"
                    },
                    "role": "user"
                }

                , {}))*/
            /*console.log(await userEndpoints.updateAnUser(6, {
                lastName: "khan"
            }))*/
            console.log(await userEndpoints.deleteAnUser(6, {}))

        };

        makeApiCall();


        return () => {

        };
    }, []);


    return (
        <>Hi</>
    )
}
