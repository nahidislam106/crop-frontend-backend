"use client";

import ProtectedLayout from "@/components/ProtectedLayout";
import PageHeader from "@/components/PageHeader";
import ModelReport from "@/components/ModelReport";

export default function ModelPage() {
  return (
    <ProtectedLayout>
      <PageHeader title="Model Info" description="How the crop model was tested. For information only." />
      <ModelReport />
    </ProtectedLayout>
  );
}
