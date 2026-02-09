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
    DialogFooter,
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
                <Button variant="ghost" size="icon" className="text-slate-400 hover:text-slate-600">
                    <Settings className="h-5 w-5" />
                    <span className="sr-only">Manage Flavors</span>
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
                            <Button type="submit" size="icon">
                                {editingFlavor ? <Pencil className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                            </Button>
                            {editingFlavor && (
                                <Button type="button" variant="outline" onClick={cancelEdit}>
                                    Cancel
                                </Button>
                            )}
                        </form>
                    </Form>

                    <div className="text-sm font-medium text-muted-foreground">Existing Flavors</div>
                    <ScrollArea className="h-[300px] w-full rounded-md border p-4">
                        <div className="space-y-2">
                            {flavors.map((flavor) => (
                                <div key={flavor} className="flex items-center justify-between p-2 rounded-lg bg-slate-50 border group hover:bg-slate-100 transition-colors">
                                    <span className="font-medium text-sm">{flavor}</span>
                                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="h-8 w-8 text-blue-500 hover:text-blue-700 hover:bg-blue-50"
                                            onClick={() => startEdit(flavor)}
                                        >
                                            <Pencil className="h-4 w-4" />
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="h-8 w-8 text-red-500 hover:text-red-700 hover:bg-red-50"
                                            onClick={() => onDeleteFlavor(flavor)}
                                        >
                                            <Trash2 className="h-4 w-4" />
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
