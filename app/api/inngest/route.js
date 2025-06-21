import { serve } from "inngest/next";
import {
  syncUserCreation,
  syncUserUpdation,
  syncUserDeletion,
  createUserOrder,
} from "@/lib/inngest/funtions";
import { inngest } from "@/lib/inngest/client";

export const { GET, POST, PUT } = serve({
  client: inngest,
  functions: [
    syncUserCreation,
    syncUserUpdation,
    syncUserDeletion,
    createUserOrder
  ],
});
