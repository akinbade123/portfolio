import { motion } from "motion/react";

import { ease } from "./motionPresets";

// Fades + slides its children in the first time they scroll into view.
const Reveal = ({ as = "div", children, className, delay = 0, y = 32, x = 0, ...rest }) => {
    const Tag = motion[as];
    return (
        <Tag
            className={className}
            initial={{ opacity: 0, y, x }}
            whileInView={{ opacity: 1, y: 0, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease, delay }}
            {...rest}
        >
            {children}
        </Tag>
    );
};

export default Reveal;
