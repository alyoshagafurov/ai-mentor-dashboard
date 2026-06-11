"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProfileTab } from "@/components/profile/profile-tab";
import { BillingTab } from "@/components/profile/billing-tab";
import { SecurityTab } from "@/components/profile/security-tab";
import { AppearanceTab } from "@/components/profile/appearance-tab";

const TABS = ["profile", "billing", "security", "appearance"] as const;

export default function ProfilePage() {
  const [tab, setTab] = React.useState<string>("profile");

  // Pick up ?tab=billing deep-links without needing a Suspense boundary.
  React.useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("tab");
    if (param && (TABS as readonly string[]).includes(param)) setTab(param);
  }, []);

  return (
    <div className="mx-auto max-w-5xl space-y-6 p-4 sm:p-6 lg:p-8">
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-2xl font-semibold tracking-tight">
          Profile & settings
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage your account, billing, and preferences.
        </p>
      </motion.div>

      <Tabs value={tab} onValueChange={setTab}>
        <TabsList className="flex w-full max-w-md">
          <TabsTrigger value="profile" className="flex-1">
            Profile
          </TabsTrigger>
          <TabsTrigger value="billing" className="flex-1">
            Billing
          </TabsTrigger>
          <TabsTrigger value="security" className="flex-1">
            Security
          </TabsTrigger>
          <TabsTrigger value="appearance" className="flex-1">
            Appearance
          </TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <ProfileTab />
        </TabsContent>
        <TabsContent value="billing">
          <BillingTab />
        </TabsContent>
        <TabsContent value="security">
          <SecurityTab />
        </TabsContent>
        <TabsContent value="appearance">
          <AppearanceTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
