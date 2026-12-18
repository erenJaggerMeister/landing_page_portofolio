import {
    Accordion,
    AccordionItem,
    AccordionTrigger,
    AccordionContent,
} from "@/components/ui/accordion"
import { Alert, AlertTitle, AlertDescription, AlertAction } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { InfoIcon } from "lucide-react"
import { Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle, 
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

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

            <h3>Component -- card</h3>
            <Card className="w-full max-w-sm text-left">
                <CardHeader>
                    <CardTitle>Login to your account</CardTitle>
                    <CardDescription>
                        Enter your email below to login to your account
                    </CardDescription>
                    <CardAction>
                        <Button variant="link">Sign Up</Button>
                    </CardAction>
                </CardHeader>
                <CardContent>
                    <form>
                        <div className="flex flex-col gap-6">
                            <div className="grid gap-2">
                                <Label htmlFor="email">Email</Label>
                                <Input id="email" type="email" placeholder="abc@example.com" required/>
                            </div>
                            <div className="grid gap-2">
                                <div className="flex items-center">
                                    <Label htmlFor="password">Password</Label>
                                    <a href="#" className="ml-auto inline-block text-sm underline-offset-4 hover:underline">Forgot your password?</a>
                                </div>
                                <Input id="password" type="password" required />
                            </div>
                        </div>
                    </form>
                </CardContent>
                <CardFooter className="flex-col gap-2">
                    <Button type="submit" className="w-full">Login</Button>
                    <Button variant="outline" className="w-full">Login with Google</Button>
                </CardFooter>
            </Card>
        </div>
    )
}

export default Introduction