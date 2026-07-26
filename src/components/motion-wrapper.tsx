import { motion, type HTMLMotionProps } from "motion/react";
import { forwardRef, type ForwardedRef, type ReactNode } from "react";

interface MotionWrapperProps extends HTMLMotionProps<"div"> {
  as?: keyof typeof motion;
  children?: ReactNode;
}

const MotionWrapper = forwardRef(
  ({ as = "div", children, ...rest }: MotionWrapperProps, ref: ForwardedRef<HTMLDivElement>) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const Component = (motion as any)[as];
    return (
      <Component ref={ref} {...rest}>
        {children}
      </Component>
    );
  },
);

MotionWrapper.displayName = "MotionWrapper";

export default MotionWrapper;
