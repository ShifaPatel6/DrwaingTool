// import "./App.css";
import DrawPage from "./Pages/DrawPage";
import Layout from "./Layout/Layout";
import { ColorProvider } from "./Context/ColorContextProvider";
import { ToolProvider } from "./Context/ToolProvider";

function App() {
  return (
    <>
      <ToolProvider>
        <ColorProvider>
          <Layout>
            <DrawPage></DrawPage>
          </Layout>
        </ColorProvider>
      </ToolProvider>
    </>
  );
}

export default App;
