export default async function BookAppointment({params}){
    let {id} = await params;
   
    return(
        <>Appointment {id}</>
    )
}