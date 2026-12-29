import { useLocation } from "@solidjs/router";
import { createEffect, on, type ParentComponent, Suspense } from "solid-js";
import { Footer } from "~/components/footer";
import Nav from "~/components/nav";
import { colorSpaceStyle } from "~/color/palette";
import { colorSpace, setColorSpace } from "~/store/color-space";

/** octahedron.world's layout: colour-space wrapper, slide-out nav, footer. */
export const OctahedronShell: ParentComponent = (props) => {
  const location = useLocation();

  // Every page starts from the default; one with its own colour sets it itself.
  createEffect(
    on(
      () => location.pathname,
      () => setColorSpace("petrol"),
    ),
  );

  return (
    <div style={colorSpaceStyle(colorSpace())}>
      <Nav />
      <Suspense>
        <div class="bg-cb">
          {props.children}
          <Footer />
        </div>
      </Suspense>
    </div>
  );
};
