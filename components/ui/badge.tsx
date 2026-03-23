import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// Badge（徽标）组件的样式变体定义
// 使用 class-variance-authority 管理不同外观的徽标
const badgeVariants = cva(
  // 基础样式：内联弹性布局、小圆角、细边框、小字体
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        // 默认：深色填充背景
        default:
          "border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
        // 次级：浅灰背景
        secondary:
          "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        // 破坏性操作：红色警示
        destructive:
          "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",
        // 轮廓：只有边框，透明背景（最常用于标签）
        outline: "text-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

// Badge 组件属性类型定义
export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

// Badge 组件本体
function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
