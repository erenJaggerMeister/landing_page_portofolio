import {
    Accordion,
    AccordionItem,
    AccordionTrigger,
    AccordionContent,
} from "@/components/ui/accordion"
import { Alert, AlertTitle, AlertDescription, AlertAction } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { InfoIcon } from "lucide-react"

const items = [
    {
        value: "item-1",
        trigger: "My Personal life",
        content: "Graduate from Parahyangan Catholic University in July 2025. Then Continue my journey as junior developer on Besmart Global Indonesia",
    },
    {
        value: "item-2",
        trigger: "Hobby",
        content: "I like to read a book, code, explore new technology, searching something new, perfumery"
    },
]

function Introduction(){
    return (
        <div className="flex flex-col gap-10">
            <h1>Hallo perkenalkan nama saya Marcellius</h1>
            <h3>Component -- Accordion</h3>
            <Accordion defaultValue={["item-1"]} className={"max-w-lg rounded-lg border"}>
                {items.map((item) => (
                    <AccordionItem key={item.value} value={item.value}>
                        <AccordionTrigger>{item.trigger}</AccordionTrigger>
                        <AccordionContent>{item.content}</AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>

            <h3>Component -- Alert</h3>
            <Alert className="max-w-md">
                <InfoIcon />
                <AlertTitle>Feature alert from shadcn</AlertTitle>
                <AlertDescription>
                    This is when I try to create alert title
                </AlertDescription>
                <AlertAction>
                    <Button size="xs" variant="default">Enable</Button>
                </AlertAction>
            </Alert>
        </div>
    )
}

export default Introduction