import { Label } from "@ui/label";
import { cn } from "cn";
import type * as React from "react";

type FormFieldProps = React.ComponentProps<"div"> & {
  invalid?: boolean;
};

function FormField({ className, invalid = false, ...props }: FormFieldProps) {
  return (
    <div
      data-slot="form-field"
      data-invalid={invalid || undefined}
      className={cn("group/form-field space-y-2", className)}
      {...props}
    />
  );
}

type FormFieldLabelProps = React.ComponentProps<typeof Label>;

function FormFieldLabel({ className, ...props }: FormFieldLabelProps) {
  return (
    <Label
      data-slot="form-field-label"
      className={cn(
        "text-sm font-medium text-foreground group-data-[invalid=true]/form-field:text-destructive-foreground",
        className,
      )}
      {...props}
    />
  );
}

function FormFieldError({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      role="alert"
      data-slot="form-field-error"
      className={cn("text-sm font-medium text-destructive", className)}
      {...props}
    />
  );
}

export { FormField, FormFieldError, FormFieldLabel };
export type { FormFieldLabelProps, FormFieldProps };
