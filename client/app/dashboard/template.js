// Animates only the page content between dashboard tabs; the sidebar stays put.
export default function DashboardTemplate({ children }) {
  return <div className='page-enter'>{children}</div>;
}
