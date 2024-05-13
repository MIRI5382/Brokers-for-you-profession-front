export const Inscribed = ({props}) => {
    debugger
    return (<>
    <div style={{paddingTop:"220px"}}>
        <table>
            <tr>
                <th>ת.ז</th>
                <th>שם</th>
                <th>מין</th>
                <th>גיל</th>
                <th>קוד מקצוע</th>
                <th>טלפון</th>
                <th>מצב מבחן</th>
            </tr>
            {props?.map(i=><tr>
                <td>{i.tzInscribed}</td>
                <td>{i.inscribedName}</td>
                <td>{i.sortInscribed}</td>
                <td>{i.age}</td>
                <td>{i.inscribedSubjectCode}</td>
                <td>{i.phoneInscribed}</td>
                <td>{i.tests}</td>
            </tr>)}
        </table>
        </div>
    </>)
}