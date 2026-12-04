import type { ActionFunctionArgs } from "react-router";
import { handleForm } from "@/lib/forms.server";

export const action = ({ request }: ActionFunctionArgs) => handleForm(request, "contact");
