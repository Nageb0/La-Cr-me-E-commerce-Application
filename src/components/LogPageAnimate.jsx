import { useState } from "react";
import { motion, AnimatePresence} from "framer-motion";
import CreateAccount from "./CreateAccount";
import SignUp from "./SignUp";

export default function LogPageAnimate() {
  const[show, setShow] = useState(true);
  return (
    <div>
      {/* <button >Toggle</button> */}

      <AnimatePresence mode="wait">
        {show ? (
          <motion.div
            key="first"
            initial={{ opacity: 0,  }}
            animate={{ opacity: 1, }}
            exit={{ opacity: 0,}}
          >
            <CreateAccount setShow={setShow} show={show} />
          </motion.div>
        ) : (
          <motion.div
            key="second"
            initial={{ opacity: 0,  }}
            animate={{ opacity: 1,  }}
            exit={{ opacity: 0,  }}
          >
            <SignUp />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
