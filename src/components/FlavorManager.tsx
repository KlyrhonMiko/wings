"use client"

import { useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Pencil, Trash2, Plus, Settings } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"

const formSchema = z.object({
    flavor: z.string().min(2, {
        message: "Flavor name must be at least 2 characters.",
    }),
})

interface FlavorManagerProps {
    flavors: string[]
    onAddFlavor: (flavor: string) => void
    onEditFlavor: (oldFlavor: string, newFlavor: string) => void
    onDeleteFlavor: (flavor: string) => void
}

export function FlavorManager({ flavors, onAddFlavor, onEditFlavor, onDeleteFlavor }: FlavorManagerProps) {
    const [open, setOpen] = useState(false)
    const [editingFlavor, setEditingFlavor] = useState<string | null>(null)

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            flavor: "",
        },
    })

    const onSubmit = (values: z.infer<typeof formSchema>) => {
        if (editingFlavor) {
            onEditFlavor(editingFlavor, values.flavor)
            setEditingFlavor(null)
        } else {
            onAddFlavor(values.flavor)
        }
        form.reset()
    }

    const startEdit = (flavor: string) => {
        setEditingFlavor(flavor)
        form.setValue("flavor", flavor)
    }

    const cancelEdit = () => {
        setEditingFlavor(null)
        form.reset()
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button
                    variant="ghost"
                    size="sm"
                    className="text-stone-400 hover:text-orange-500 hover:bg-orange-50/60 gap-1.5"
                >
                    <Settings className="h-4 w-4" />
                    <span className="text-xs font-medium hidden sm:inline">Manage</span>
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Manage Flavors</DialogTitle>
                    <DialogDescription>
                        Add, edit, or remove wing flavors.
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-4 py-4">
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="flex gap-2">
                            <FormField
                                control={form.control}
                                name="flavor"
                                render={({ field }) => (
                                    <FormItem className="flex-1">
                                        <FormControl>
                                            <Input placeholder="Enter flavor name..." {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <Button
                                type="submit"
                                size="icon"
                                className="bg-orange-500 hover:bg-orange-600 shrink-0"
                            >
                                {editingFlavor ? <Pencil className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                            </Button>
                            {editingFlavor && (
                                <Button type="button" variant="outline" onClick={cancelEdit}>
                                    Cancel
                                </Button>
                            )}
                        </form>
                    </Form>

                    <div className="text-xs font-semibold text-stone-400 uppercase tracking-wider">
                        Existing Flavors
                    </div>
                    <ScrollArea className="h-[300px] w-full rounded-xl border p-3">
                        <div className="space-y-1.5">
                            {flavors.map((flavor) => (
                                <div
                                    key={flavor}
                                    className="flex items-center justify-between py-2.5 px-3 rounded-xl bg-stone-50/80 border border-stone-100 group hover:bg-stone-100/80 transition-colors"
                                >
                                    <span className="font-medium text-sm text-stone-700">{flavor}</span>
                                    <div className="flex gap-1 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="h-8 w-8 text-orange-500 hover:text-orange-700 hover:bg-orange-50"
                                            onClick={() => startEdit(flavor)}
                                        >
                                            <Pencil className="h-3.5 w-3.5" />
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="h-8 w-8 text-red-400 hover:text-red-600 hover:bg-red-50"
                                            onClick={() => onDeleteFlavor(flavor)}
                                        >
                                            <Trash2 className="h-3.5 w-3.5" />
                                        </Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </ScrollArea>
                </div>
            </DialogContent>
        </Dialog>
    )
}
