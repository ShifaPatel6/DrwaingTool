import Header from "../common/Header";

const Layout = ({ children }) => {
  return (
    <>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          height: "100vh",
          width: "100vw",
        }}
      >
        <Header />
        {children}
      </div>
    </>
  );
};

export default Layout;
