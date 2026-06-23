import { user, userRelations } from "./user.model";
import { session, sessionRelations } from "./session.model";
import { account, accountRelations } from "./account.model";
import { verification } from "./verification.model";

export const schema = {
  user,
  session,
  account,
  verification,
  userRelations,
  sessionRelations,
  accountRelations,
};
