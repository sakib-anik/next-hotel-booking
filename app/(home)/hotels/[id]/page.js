import Gallery from "@/components/hotel/details/Gallery";
import Overview from "@/components/hotel/details/Overview";
import Summary from "@/components/hotel/details/Summary";
import { getHotelById } from "@/database/queries";

export default async function page({ params, searchParams }) {
  const pparams = await params;
  const id = pparams.id;
  const sparams = await searchParams;

  const checkin = sparams?.checkin || "";
  const checkout = sparams?.checkout || "";
  const hotelInfo = await getHotelById(id, checkin, checkout);
  return (
    <>
      <Summary hotelInfo={hotelInfo} checkin={checkin} checkout={checkout} />
      <Gallery gallery={hotelInfo?.gallery} />
      <Overview overview={hotelInfo?.overview} />
    </>
  );
}
