"use client"

import { subjects } from "@/constants"
import { formUrlQuery, removeKeysFromUrlQuery } from "@jsmastery/utils"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useRouter, useSearchParams } from "next/navigation"
import { useEffect, useState } from "react"

const SubjectFilter = () => {
    const router = useRouter()
    const searchParams = useSearchParams()
    const query = searchParams.get("subject") || ""
    const [subject, setSubject] = useState<string>(query)

    useEffect(() => {
        let newUrl = ""
        if (subject === "") {
            newUrl = removeKeysFromUrlQuery({
                params: searchParams.toString(),
                keysToRemove: ["subject"]
            })
        }
        else {
            newUrl = formUrlQuery({
                params: searchParams.toString(),
                key: "subject",
                value: subject
            })
        }
        router.push(newUrl, { scroll: false })
    }, [subject])

    return (
        <Select onValueChange={(v) => setSubject(v === "all" ? "" : v)} value={subject || undefined}>
            <SelectTrigger className="w-48 px-4 py-2 border border-gray-300 rounded-lg shadow-sm bg-white text-black focus:outline-none focus:ring-2 focus:ring-primary capitalize transition hover:border-primary">
                <SelectValue placeholder="Select subject" />
            </SelectTrigger>
            <SelectContent className="bg-white border border-gray-200 rounded-lg shadow-lg mt-2">
                <SelectItem value="all" className="capitalize px-4 py-2 hover:bg-gray-100 cursor-pointer">All subjects</SelectItem>
                {subjects.map((subject) => (
                    <SelectItem
                        value={subject}
                        key={subject}
                        className="capitalize px-4 py-2 hover:bg-gray-100 cursor-pointer"
                    >
                        {subject}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    )
}

export default SubjectFilter