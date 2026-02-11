"use client"

import * as React from "react"
import * as DialogPrimitive from "@radix-ui/react-dialog"
import { X } from "lucide-react"

import { cn } from "@/lib/utils"

const Dialog = DialogPrimitive.Root

const DialogTrigger = DialogPrimitive.Trigger

const DialogPortal = DialogPrimitive.Portal

const DialogClose = DialogPrimitive.Close

const DialogOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, style, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={cn(
      "fixed inset-0 z-50 bg-black/60 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
      className
    )}
    style={style}
    {...props}
  />
))
DialogOverlay.displayName = DialogPrimitive.Overlay.displayName

const DISMISS_THRESHOLD = 80

const DialogContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>
>(({ className, children, ...props }, ref) => {
  const overlayRef = React.useRef<HTMLDivElement>(null)
  const closeRef = React.useRef<HTMLButtonElement>(null)
  const handleRef = React.useRef<HTMLDivElement>(null)
  const touchStartY = React.useRef<number | null>(null)
  const dragYRef = React.useRef(0)
  const cleanupRef = React.useRef<(() => void) | null>(null)

  const mergedRef = React.useCallback(
    (node: HTMLDivElement | null) => {
      // Forward ref
      if (typeof ref === "function") ref(node)
      else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = node

      // Cleanup previous listeners
      if (cleanupRef.current) {
        cleanupRef.current()
        cleanupRef.current = null
      }

      if (!node) return

      const onTouchStart = (e: TouchEvent) => {
        const target = e.target as HTMLElement
        if (!target.closest("[data-drag-handle]")) return
        touchStartY.current = e.touches[0].clientY
        dragYRef.current = 0
        node.style.transition = "none"
        if (overlayRef.current) overlayRef.current.style.transition = "none"
      }

      const onTouchMove = (e: TouchEvent) => {
        if (touchStartY.current === null) return
        const dy = Math.max(0, e.touches[0].clientY - touchStartY.current)
        dragYRef.current = dy
        node.style.transform = `translateY(${dy}px)`
        if (overlayRef.current) {
          overlayRef.current.style.opacity = `${Math.max(0, 1 - dy / 300)}`
        }
        if (handleRef.current) {
          handleRef.current.style.backgroundColor = dy > 4 ? "rgb(168 162 158)" : "rgb(214 211 209)"
        }
      }

      const onTouchEnd = () => {
        if (touchStartY.current === null) return
        const dy = dragYRef.current
        touchStartY.current = null

        if (dy > DISMISS_THRESHOLD) {
          node.style.transition = "transform 200ms cubic-bezier(.4,0,.2,1)"
          node.style.transform = "translateY(100%)"
          if (overlayRef.current) {
            overlayRef.current.style.transition = "opacity 200ms ease"
            overlayRef.current.style.opacity = "0"
          }
          setTimeout(() => closeRef.current?.click(), 180)
        } else {
          node.style.transition = "transform 300ms cubic-bezier(.25,.46,.45,.94)"
          node.style.transform = "translateY(0px)"
          if (overlayRef.current) {
            overlayRef.current.style.transition = "opacity 300ms ease"
            overlayRef.current.style.opacity = ""
          }
          if (handleRef.current) {
            handleRef.current.style.backgroundColor = ""
          }
          const cleanup = () => {
            node.style.transition = ""
            node.style.transform = ""
            node.removeEventListener("transitionend", cleanup)
          }
          node.addEventListener("transitionend", cleanup)
        }
      }

      node.addEventListener("touchstart", onTouchStart, { passive: true })
      node.addEventListener("touchmove", onTouchMove, { passive: true })
      node.addEventListener("touchend", onTouchEnd, { passive: true })

      cleanupRef.current = () => {
        node.removeEventListener("touchstart", onTouchStart)
        node.removeEventListener("touchmove", onTouchMove)
        node.removeEventListener("touchend", onTouchEnd)
      }
    },
    [ref]
  )

  return (
    <DialogPortal>
      <DialogOverlay ref={overlayRef} />
      <DialogPrimitive.Content
        ref={mergedRef}
        className={cn(
          // Mobile: bottom-sheet pattern
          "fixed z-50 grid w-full border bg-background shadow-2xl duration-300 data-[state=open]:animate-in data-[state=closed]:animate-out",
          // Mobile positioning & animation
          "inset-x-0 bottom-0 rounded-t-2xl p-0",
          "data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
          "data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom",
          // Desktop (sm+): centered dialog
          "sm:inset-auto sm:left-[50%] sm:top-[50%] sm:translate-x-[-50%] sm:translate-y-[-50%] sm:rounded-xl sm:max-w-lg sm:w-[calc(100%-2rem)]",
          "sm:data-[state=closed]:slide-out-to-bottom-0 sm:data-[state=open]:slide-in-from-bottom-0",
          "sm:data-[state=closed]:zoom-out-95 sm:data-[state=open]:zoom-in-95",
          "sm:data-[state=closed]:slide-out-to-left-1/2 sm:data-[state=closed]:slide-out-to-top-[48%]",
          "sm:data-[state=open]:slide-in-from-left-1/2 sm:data-[state=open]:slide-in-from-top-[48%]",
          className
        )}
        {...props}
      >
        {/* Mobile drag handle — touch target for swipe-to-dismiss */}
        <div className="sm:hidden flex justify-center pt-3 pb-1 cursor-grab active:cursor-grabbing" data-drag-handle>
          <div ref={handleRef} className="h-1 w-10 rounded-full bg-stone-300 transition-colors" />
        </div>
        {children}
        <DialogPrimitive.Close
          ref={closeRef}
          className="absolute right-4 top-4 sm:right-4 sm:top-4 z-10 rounded-full p-1.5 bg-stone-100/80 sm:bg-transparent opacity-70 ring-offset-background transition-all hover:opacity-100 hover:bg-stone-200/80 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground"
        >
          <X className="h-4 w-4" />
          <span className="sr-only">Close</span>
        </DialogPrimitive.Close>
      </DialogPrimitive.Content>
    </DialogPortal>
  )
})
DialogContent.displayName = DialogPrimitive.Content.displayName

const DialogHeader = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "flex flex-col space-y-1.5 text-center sm:text-left",
      className
    )}
    {...props}
  />
)
DialogHeader.displayName = "DialogHeader"

const DialogFooter = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
      className
    )}
    {...props}
  />
)
DialogFooter.displayName = "DialogFooter"

const DialogTitle = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={cn(
      "text-lg font-semibold leading-none tracking-tight",
      className
    )}
    {...props}
  />
))
DialogTitle.displayName = DialogPrimitive.Title.displayName

const DialogDescription = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description
    ref={ref}
    className={cn("text-sm text-muted-foreground", className)}
    {...props}
  />
))
DialogDescription.displayName = DialogPrimitive.Description.displayName

export {
  Dialog,
  DialogPortal,
  DialogOverlay,
  DialogTrigger,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
}

