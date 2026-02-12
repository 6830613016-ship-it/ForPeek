'use client'
import { StudentType, STYLE } from '@/constants/type'


export default function ListStudent({ students }: { students: StudentType[] }) {
    return (
        <div className={STYLE}>
            <ListStudentItem students={students} />
        </div >
    )
}


function ListStudentItem({ students }: { students: StudentType[] }) {
    return <ul>
        {students.map(s => (
            <li className={STYLE}
                key={s.id}>
                <div>{s.id}</div>
                <div>{s.task}</div>
                <div>{s.time}</div>
                <div>{s.isDone ? "true" : "false"}</div>
            </li>))
        }
    </ul>
}
