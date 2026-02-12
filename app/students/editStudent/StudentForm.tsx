'use client'



import { createStudent, deleteStudent, updateStudent } from '@/app/_actions/studentAction'
import { StudentType, STYLE } from '@/constants/type'
import { useState, useTransition } from 'react'



export default function StudentForm({ students }: { students: StudentType[] }) {


    const [isPending, startTransition] = useTransition()
    const [deletingId, setDeletingId] = useState<string | null>(null)


    return (
        <div className={STYLE}>
            {/* CREATE */}
            <form action={createStudent}>
                <input className={STYLE} name="name" placeholder="task" required />
                <input className={STYLE} name="age" placeholder="time"
                    type="number" required />
                <button className={STYLE}>Add</button>
            </form>
            <hr />


            {/* LIST + UPDATE + DELETE */}
            {students.map(s => (
                <form key={s.id} action={updateStudent}>
                    <input className={STYLE} type="hidden" name="id" value={s.id} />
                    <input className={STYLE}
                        type="text" name="name" defaultValue={s.task} />
                    <input className={STYLE}
                        type="number" name="age" defaultValue={s.time} />
                    <label htmlFor="">
                        <input type="checkbox" name='isDone' defaultChecked={s.isDone} />
                    </label>
                    <button className={STYLE}>Update</button>
                    <button className={STYLE} type="button"
                        onClick={() => {
                            setDeletingId(s.id)
                            startTransition(() => deleteStudent(s.id))
                        }}
                    >
                        {isPending && deletingId === s.id ? "Deleting..." : "Delete"}
                    </button>
                </form>
            ))
            }
        </div >
    )
}
