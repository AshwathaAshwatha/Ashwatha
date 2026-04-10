import {useState, useEffect} from "react";
function Home() {
    const [studentdata, setstudent] = useState("");
    const [collegedata, setcollegedata] = useState("");
    useEffect(function () {
        const data = {
            name: "Ashwatha",
            age: "19",
            collegeaddress: "MAPSCOLLEGE",
            course: "BCA",
            skill: "good in SQL,python,HTML,java,c,c#,r,data visualization,fast typing",
        };
        const collegedata = {
            name: "MAPS",
            place: "Buntshostel",
            course: "BCA",
            ContactDetails: "356743565673",
            since: "2006",
            Education: "north state university",
            bloodgroup:"A+",
        };

        setstudent(data);
        setcollegedata(collegedata);
    }, []);

    return (
        <div>
            <p>name:{studentdata.name}</p>
            <p>age:{studentdata.age}</p>
            <p>collegeaddress:{studentdata.collegeaddress}</p>
            <p>course:{studentdata.course}</p>
            <p>bloodgroup:{studentdata.bloodgroup}</p>
            <p>skill:{studentdata.skill}</p>
            <br></br>
            <p>place:{collegedata.place}</p>
            <p>course:{collegedata.course}</p>
            <p>ContactDetails:{collegedata.ContactDetails}</p>
            <p>since:{collegedata.since}</p>
        </div>
    );
}
export default Home;
