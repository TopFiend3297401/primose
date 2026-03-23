DROP POLICY "Allow service role full access" ON public.bookings;

CREATE POLICY "Deny all direct access" ON public.bookings
  FOR SELECT USING (false);

CREATE POLICY "Deny all direct inserts" ON public.bookings
  FOR INSERT WITH CHECK (false);

CREATE POLICY "Deny all direct updates" ON public.bookings
  FOR UPDATE USING (false);

CREATE POLICY "Deny all direct deletes" ON public.bookings
  FOR DELETE USING (false);