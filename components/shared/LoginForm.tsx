import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Image from "next/image"

export function LoginForm() {
  return (
    <Card className="w-full max-w-sm border-slate-200 shadow-lg">
      <CardHeader>
        <div className="flex items-center justify-center mb-4">
            <Image
                src="/assets/logo.svg"
                alt="Logo"
                className="w-16 h-16 scale-150 rounded-full"
                width={64}
                height={64}
            />
        </div>
        <CardTitle>Welcome 😊👋</CardTitle>
        <CardDescription>
          Enter your credential below to login to your account
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form>
          <div className="flex flex-col gap-6">
            <div className="grid gap-2">
              <Label htmlFor="email">NIK</Label>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                required
              />
            </div>
            <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor="password">Password</Label>
              </div>
              <Input id="password" type="password" required showPasswordToggle={true} />
            </div>
          </div>
        </form>
      </CardContent>
      <CardFooter className="flex-col gap-2">
        <Button type="submit" className="w-full">
          Login
        </Button>
      </CardFooter>
    </Card>
  )
}
