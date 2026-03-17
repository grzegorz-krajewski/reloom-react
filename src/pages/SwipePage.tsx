import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
} from "framer-motion";
import { getStyleCards, answerSwipe } from "../lib/api";
import type { SwipeChoice } from "../lib/storage";

type Card = Awaited<ReturnType<typeof getStyleCards>>[number];

const SWIPE_THRESHOLD = 120;

export function SwipePage() {
  const [cards, setCards] = useState<Card[]>([]);
  const [index, setIndex] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 0, 200], [-10, 0, 10]);

  const noOpacity = useTransform(x, [-160, -60, 0], [0.9, 0.35, 0]);
  const yesOpacity = useTransform(x, [0, 60, 160], [0, 0.35, 0.9]);

  const noLabelOpacity = useTransform(x, [-140, -70, 0], [1, 0.5, 0]);
  const yesLabelOpacity = useTransform(x, [0, 70, 140], [0, 0.5, 1]);

  useEffect(() => {
    getStyleCards().then((data) => setCards(data));
  }, []);

  const current = useMemo(() => cards[index], [cards, index]);

  async function choose(choice: SwipeChoice) {
    if (!current || isSubmitting) return;

    try {
      setIsSubmitting(true);
      await answerSwipe(current.id, choice);

      if (index >= cards.length - 1) {
        navigate("/style-result");
        return;
      }

      setIndex((i) => i + 1);
      x.set(0);
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleDragEnd(offsetX: number) {
    if (offsetX < -SWIPE_THRESHOLD) {
      void choose("no");
      return;
    }

    if (offsetX > SWIPE_THRESHOLD) {
      void choose("yes");
      return;
    }

    x.set(0);
  }

  if (!current) {
    return (
      <main className="screen">
        <div className="small">Ładujemy karty stylu...</div>
      </main>
    );
  }

  return (
    <main className="screen">
      <div className="meta-row">
        <div>
          <div className="kicker">Style Swipe</div>
          <h2 className="section-title" style={{ marginTop: 8 }}>
            Wybieraj intuicyjnie
          </h2>
        </div>

        <div className="badge">
          {index + 1} / {cards.length}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          drag="x"
          style={{ x, rotate, touchAction: "pan-y", marginTop: 16 }}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.2}
          onDragEnd={(_, info) => handleDragEnd(info.offset.x)}
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: -20 }}
          whileDrag={{ scale: 1.02 }}
        >
          <div style={{ position: "relative" }}>
            <img
              src={current.image}
              alt={current.title}
              className="swipe-image"
            />

            <motion.div
              style={{
                opacity: noOpacity,
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(0deg, rgba(220,38,38,.42), rgba(220,38,38,.42))",
                borderRadius: 24,
                pointerEvents: "none",
              }}
            />

            <motion.div
              style={{
                opacity: yesOpacity,
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(0deg, rgba(22,163,74,.42), rgba(22,163,74,.42))",
                borderRadius: 24,
                pointerEvents: "none",
              }}
            />

            <motion.div
              style={{
                opacity: noLabelOpacity,
                position: "absolute",
                top: 20,
                left: 20,
                padding: "10px 14px",
                borderRadius: 999,
                background: "rgba(185, 28, 28, 0.92)",
                color: "#fff",
                fontWeight: 700,
                letterSpacing: ".08em",
                fontSize: 13,
                pointerEvents: "none",
              }}
            >
              NIE MOJE
            </motion.div>

            <motion.div
              style={{
                opacity: yesLabelOpacity,
                position: "absolute",
                top: 20,
                right: 20,
                padding: "10px 14px",
                borderRadius: 999,
                background: "rgba(21, 128, 61, 0.92)",
                color: "#fff",
                fontWeight: 700,
                letterSpacing: ".08em",
                fontSize: 13,
                pointerEvents: "none",
              }}
            >
              MOJE
            </motion.div>
          </div>

          <div
            className="floating-card"
            style={{ marginTop: -44, position: "relative" }}
          >
            <h3
              style={{
                margin: "0 0 8px",
                fontSize: 24,
                letterSpacing: "-.03em",
              }}
            >
              {current.title}
            </h3>

            <div className="chips">
              {current.tags.map((tag) => (
                <span key={tag} className="chip">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      <p className="small" style={{ textAlign: "center", marginTop: 12 }}>
        Przesuń w lewo, jeśli to nie Twój klimat. Przesuń w prawo, jeśli czujesz,
        że to Twoje.
      </p>
    </main>
  );
}