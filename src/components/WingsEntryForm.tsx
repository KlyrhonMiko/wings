"use client"

import { useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { Check, ChevronsUpDown, Plus } from "lucide-react"
import { useForm } from "react-hook-form"
import { z } from "zod"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from "@/components/ui/command"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"

const formSchema = z.object({
    flavor: z.string().min(2, {
        message: "Flavor name must be at least 2 characters.",
    }),
})

interface WingEntryFormProps {
    onOrderAdded: (flavor: string) => void
    recentFlavors?: string[]
    trigger?: React.ReactNode
}

export function WingEntryForm({ onOrderAdded, recentFlavors = [], trigger }: WingEntryFormProps) {
    const [open, setOpen] = useState(false) // Dialog open state
    const [comboboxOpen, setComboboxOpen] = useState(false) // Combobox (Popover) open state
    const [searchValue, setSearchValue] = useState("")

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            flavor: "",
        },
    })

    function onSubmit(values: z.infer<typeof formSchema>) {
        onOrderAdded(values.flavor)
        setOpen(false)
        form.reset()
        setSearchValue("")
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                {trigger ? trigger : (
                    <Button size="lg" className="w-full text-lg font-semibold shadow-md">
                        <Plus className="mr-2 h-5 w-5" /> Add New Order
                    </Button>
                )}
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader className="px-4 sm:px-6 pt-2 sm:pt-4 pb-0 shrink-0">
                    <DialogTitle>Add Wing Order</DialogTitle>
                    <DialogDescription>
                        Record your latest wing experience.
                    </DialogDescription>
                </DialogHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 px-4 sm:px-6 pt-4 pb-5 sm:pb-6 pb-safe">
                        <FormField
                            control={form.control}
                            name="flavor"
                            render={({ field }) => (
                                <FormItem className="flex flex-col">
                                    <FormLabel>Flavor Name</FormLabel>
                                    <Popover open={comboboxOpen} onOpenChange={setComboboxOpen}>
                                        <PopoverTrigger asChild>
                                            <FormControl>
                                                <Button
                                                    variant="outline"
                                                    role="combobox"
                                                    aria-expanded={comboboxOpen}
                                                    className={cn(
                                                        "w-full justify-between",
                                                        !field.value && "text-muted-foreground"
                                                    )}
                                                >
                                                    {field.value
                                                        ? field.value
                                                        : "Select or enter flavor"}
                                                    <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                                                </Button>
                                            </FormControl>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-[375px] p-0" align="start">
                                            <Command>
                                                <CommandInput
                                                    placeholder="Search flavor..."
                                                    value={searchValue}
                                                    onValueChange={setSearchValue}
                                                />
                                                <CommandList>
                                                    <CommandEmpty>
                                                        {searchValue && (
                                                            <div
                                                                className="px-2 py-1.5 text-sm cursor-pointer hover:bg-accent hover:text-accent-foreground rounded-sm"
                                                                onClick={() => {
                                                                    form.setValue("flavor", searchValue)
                                                                    setComboboxOpen(false)
                                                                }}
                                                            >
                                                                Create &quot;{searchValue}&quot;
                                                            </div>
                                                        )}
                                                        {!searchValue && "No recent flavors found."}
                                                    </CommandEmpty>
                                                    <CommandGroup>
                                                        {recentFlavors.map((flavor) => (
                                                            <CommandItem
                                                                value={flavor}
                                                                key={flavor}
                                                                onSelect={() => {
                                                                    form.setValue("flavor", flavor)
                                                                    setComboboxOpen(false)
                                                                }}
                                                            >
                                                                <Check
                                                                    className={cn(
                                                                        "mr-2 h-4 w-4",
                                                                        flavor === field.value
                                                                            ? "opacity-100"
                                                                            : "opacity-0"
                                                                    )}
                                                                />
                                                                {flavor}
                                                            </CommandItem>
                                                        ))}
                                                        {searchValue && !recentFlavors.includes(searchValue) && (
                                                            <CommandItem
                                                                value={searchValue}
                                                                onSelect={() => {
                                                                    form.setValue("flavor", searchValue)
                                                                    setComboboxOpen(false)
                                                                }}
                                                            >
                                                                <Plus className="mr-2 h-4 w-4" />
                                                                Create &quot;{searchValue}&quot;
                                                            </CommandItem>
                                                        )}
                                                    </CommandGroup>
                                                </CommandList>
                                            </Command>
                                        </PopoverContent>
                                    </Popover>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <button
                            type="submit"
                            className="w-full py-2.5 sm:py-3 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white text-sm sm:text-base font-semibold rounded-xl transition-all duration-200 shadow-md shadow-orange-500/20 flex items-center justify-center gap-2 active:scale-[0.98] touch-manipulation"
                        >
                            Save Order
                        </button>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    )
}
