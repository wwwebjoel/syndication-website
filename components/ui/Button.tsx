import { ButtonHTMLAttributes, AnchorHTMLAttributes } from "react";

type ButtonVariant = "primary" | "secondary" | "outline";
type ButtonSize = "sm" | "md" | "lg";

type BaseProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

type AsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
type AsLink = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

type ButtonProps = AsButton | AsLink;

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-gold-400 text-navy-900 hover:bg-gold-500 font-semibold shadow-lg hover:shadow-xl",
  secondary:
    "bg-navy-800 text-white hover:bg-navy-700 font-semibold border border-navy-600",
  outline:
    "border-2 border-gold-400 text-gold-400 hover:bg-gold-400 hover:text-navy-900 font-semibold",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

export default function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", className = "", ...rest } = props;
  const classes = `inline-flex items-center justify-center rounded-lg transition-all duration-200 cursor-pointer ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  if (props.href !== undefined) {
    const { href, ...anchorRest } = rest as AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
    return <a href={href} className={classes} {...anchorRest} />;
  }

  return <button className={classes} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)} />;
}
