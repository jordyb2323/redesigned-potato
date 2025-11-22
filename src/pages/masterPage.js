$w.onReady(function () {
  let lastScroll = 0;

  $w("#header").onViewportEnter(() => {
    $w("#header").show("fade", { duration: 200 });
  });

  $w("#header").onViewportLeave(() => {
    $w("#header").show();
  });

  $w("#sitePage").onViewportScroll(() => {
    const current = $w("#sitePage").scrollY;

    if (current > lastScroll && current > 50) {
      $w("#header").hide("fade", { duration: 250 });
    } else {
      $w("#header").show("fade", { duration: 250 });
    }

    lastScroll = current;
  });
});