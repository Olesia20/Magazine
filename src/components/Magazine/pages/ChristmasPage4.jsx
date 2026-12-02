function ChristmasPage4({ language, pageNumber = 4 }) {
  return (
    <div className={`christmas-page-content ${language}`}>
      {language === "ua" ? (
        <>
          <span className="christmas-page-subtitle">РІЗДВЯНІ ТРАДИЦІЇ</span>
          <h2>Різдво в Україні</h2>
          <p>
            Різдво в Україні — це особливий час, коли
            <em> християнські традиції</em> переплітаються з давніми народними
            звичаями. Це свято народження Христа, родинного тепла, надії та
            світла, яке об’єднує покоління.
          </p>
          <p>
            Напередодні Різдва родина збирається за святковим столом на{" "}
            <strong>Святвечір</strong>. Традиційно готують дванадцять пісних
            страв, серед яких особливе місце посідає кутя — символ достатку,
            єдності та пам’яті про предків.
          </p>
          <p>
            Різдвяні колядки наповнюють оселі святковими мелодіями, а вертепи
            розповідають історію народження Христа.
          </p>
          <p>
            Особливе місце посідають традиційні символи:
            <strong> дідух, трійця та солом’яний павук</strong>. Кожен із них
            зберігає власну історію та символічне значення.
          </p>
        </>
      ) : (
        <>
          <span className="christmas-page-subtitle">CHRISTMAS TRADITIONS</span>
          <h2>Christmas in Ukraine</h2>
          <p>
            Christmas in Ukraine is a special time when
            <em> Christian traditions</em> intertwine with ancient folk customs.
            It celebrates the birth of Christ, bringing generations together
            through family, hope and light.
          </p>
          <p>
            On Christmas Eve, families gather for
            <strong> Sviat Vechir</strong>, the Holy Supper. Traditionally,
            twelve meatless dishes are prepared, with kutia holding a special
            place as a symbol of abundance, unity and remembrance of ancestors.
          </p>
          <p>
            Christmas carols fill homes with festive melodies, while traditional
            nativity plays, known as vertep, tell the story of Christ’s birth.
          </p>
          <p>
            Traditional symbols also hold a special place:
            <strong>
              {" "}
              the didukh, the tryiitsia and the straw Christmas spider
            </strong>
            . Each carries its own history and symbolic meaning.
          </p>
        </>
      )}
      <span className="christmas-page-number">{pageNumber}</span>
    </div>
  );
}
export default ChristmasPage4;
