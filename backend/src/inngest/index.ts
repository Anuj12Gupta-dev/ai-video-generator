import { Inngest } from "inngest";
import { pool } from "../db/index.js";

// Create a client to send and receive events
export const inngest = new Inngest({ id: "looma" });

export const createUser = inngest.createFunction(
  { id: "create-user" },
  { event: "clerk/user.created" },
  async ({ event, step }) => {
    const { id, email_addresses, first_name, last_name, image_url } = event.data;
    const email = email_addresses[0]?.email_address;

    if (!email) {
      return { error: "No email address found" };
    }

    await step.run("create-user-db", async () => {
      const client = await pool.connect();
      try {
        await client.query(
          `INSERT INTO users (clerk_id, email, first_name, last_name, image_url)
           VALUES ($1, $2, $3, $4, $5)
           ON CONFLICT (clerk_id) DO UPDATE SET
             email = EXCLUDED.email,
             first_name = EXCLUDED.first_name,
             last_name = EXCLUDED.last_name,
             image_url = EXCLUDED.image_url,
             updated_at = CURRENT_TIMESTAMP`,
          [id, email, first_name, last_name, image_url]
        );
      } finally {
        client.release();
      }
    });

    return { success: true, message: `User ${id} created/updated` };
  }
);

export const deleteUser = inngest.createFunction(
  { id: "delete-user" },
  { event: "clerk/user.deleted" },
  async ({ event, step }) => {
    const { id } = event.data;
    
    await step.run("delete-user-db", async () => {
      const client = await pool.connect();
      try {
        await client.query("DELETE FROM users WHERE clerk_id = $1", [id]);
      } finally {
        client.release();
      }
    });

    return { success: true, message: `User ${id} deleted` };
  }
);

export const functions = [createUser, deleteUser];