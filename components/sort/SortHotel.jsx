export default function SortHotel() {
  return (
    <div>
      <h3 className="font-bold text-lg">Sort By</h3>
      <form action="" className="flex flex-col gap-2 mt-2">
        <label htmlFor="highToLow">
          <input type="radio" name="sort_by" value="highToLow" id="highToLow" />
          Price High to Low
        </label>

        <label htmlFor="lowToHigh">
          <input type="radio" name="sort_by" value="lowToHigh" id="lowToHigh" />
          Price Low to high
        </label>
      </form>
    </div>
  );
}
