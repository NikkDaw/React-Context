import { fname,lname } from "./App";

const CompC=()=>{
    return(
        <>
            <fname.Consumer>
                {(ufname)=>{
                    return(
                        <lname.Consumer>
                            {(ulname)=>{              //For preventing this complexity using contextAPI we use contextAPI HOOK in CompB
                                return(
                                    <h1>User Name is: {ufname} {ulname}</h1>
                                )
                            }}
                        </lname.Consumer>
                    )
                }}
            </fname.Consumer>
            {/* <h1>User Name is: {}</h1> */}
        </>
    )
}
export default CompC;