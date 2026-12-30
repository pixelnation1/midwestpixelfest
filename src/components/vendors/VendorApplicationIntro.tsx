import Link from "next/link";
import { vendorPaymentWindowDays } from "@/lib/vendors";
export function VendorApplicationIntro() {
  return (
    <div className="market-intro">
      Have your contact details, product mix, display dimensions and power needs
      handy. We review each application for fit and availability. If approved,
      payment is due within {vendorPaymentWindowDays} calendar days of the offer
      and confirms your space.{" "}
      <Link href="/vendors/policies" target="_blank" rel="noopener">
        Read vendor policies (new tab)
      </Link>
      .
    </div>
  );
}
