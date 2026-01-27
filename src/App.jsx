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


        };

        makeApiCall();


        return () => {

        };
    }, []);


    return (
        <>Hi</>
    )
}
