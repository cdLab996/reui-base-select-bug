"use client"

import { Button } from "@/components/ui/button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import ShadcnSelectDemo from "@/components/ShadcnSelect"
import ReuiBaseSelectDemo from "@/components/ReuiBaseSelect"

function SelectSection() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="mb-2 text-sm font-medium text-muted-foreground">
          base-select（@base-ui-components/react/select）
        </h2>
        <ReuiBaseSelectDemo />
      </div>

      <div>
        <h2 className="mb-2 text-sm font-medium text-muted-foreground">
          select（@radix-ui/react-select）
        </h2>
        <ShadcnSelectDemo />
      </div>
    </div>
  )
}

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-start p-4 space-y-8">
      <div className="w-full max-w-sm">
        <h1 className="text-xl font-semibold mb-4 text-center">Select Components Demo</h1>
        <SelectSection />
      </div>

      <Drawer direction="left">
        <DrawerTrigger asChild>
          <Button variant="outline" className="w-full max-w-xs">
            Open Drawer
          </Button>
        </DrawerTrigger>
        <DrawerContent>
          <div className="mx-auto w-full max-w-sm">
            <DrawerHeader>
              <DrawerTitle>Move Goal</DrawerTitle>
              <DrawerDescription>Set your daily activity goal.</DrawerDescription>
            </DrawerHeader>
            <div className="px-4 pb-4">
              <SelectSection />
            </div>
            <DrawerFooter className="pt-0">
              <Button>Submit</Button>
              <DrawerClose asChild>
                <Button variant="outline">Cancel</Button>
              </DrawerClose>
            </DrawerFooter>
          </div>
        </DrawerContent>
      </Drawer>
    </div>
  )
}