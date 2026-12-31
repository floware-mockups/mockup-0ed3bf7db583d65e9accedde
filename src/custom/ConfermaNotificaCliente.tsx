// @ts-nocheck
import { customTicker, customTimers } from "../customGuard.ts";
const __mk = customTicker("ConfermaNotificaCliente");
const { setTimeout, setInterval, clearTimeout, clearInterval } = customTimers("ConfermaNotificaCliente");
import { Button, Dialog, Field, useTable, type ConfirmProps } from "../floware";

export default function ConfermaNotificaCliente({ action, confirm, cancel }: ConfirmProps) {__mk();
  const table = useTable(action.pageId);
  const iStato = table ? table.column("Stato") : -1;
  const iCliente = table ? table.column("Cliente") : -1;
  const iRichiesta = table ? table.column("Richiesta") : -1;
  const iNotifica = table ? table.column("Notifica al cliente") : -1;
  const disponibile = Boolean(table && iStato >= 0 && iCliente >= 0 && iRichiesta >= 0 && iNotifica >= 0);
  const cliente = table && iCliente >= 0 ? table.value(action.row, iCliente) : "";
  const richiesta = table && iRichiesta >= 0 ? table.value(action.row, iRichiesta) : "";
  const nuovoStato = action.to || "";
  const pronto = disponibile && Boolean(cliente && richiesta && nuovoStato);
  const confermaCambio = () => {__mk();
    if (!table || !pronto) return;
    table.setCell(action.rowIndex, iNotifica, "Da inviare");
    confirm();
  };
  return (
    <Dialog title="Confermi il cambio di stato?" onClose={cancel} footer={<><Button variant="secondary" onClick={cancel}>Annulla</Button><Button onClick={confermaCambio} disabled={!pronto}>Conferma e prepara notifica</Button></>}>
      {pronto ? <div className="grid gap-3">
        <Field label="Richiesta">{richiesta}</Field>
        <Field label="Cliente">{cliente}</Field>
        <Field label="Cambio di stato">{action.from} → {nuovoStato}</Field>
        <div className="rounded-lg border border-(--mk-border) bg-(--mk-subtle) p-3">
          <p className="font-semibold">Anteprima notifica</p>
          <p>Destinatario: {cliente}</p>
          <p>Oggetto: aggiornamento richiesta «{richiesta}»</p>
          <p>La richiesta «{richiesta}» è passata allo stato «{nuovoStato}».</p>
        </div>
        <p className="text-sm text-(--mk-muted)">La conferma imposta la notifica su «Da inviare», anche se una precedente risultava inviata. Questa è una simulazione in memoria: nessuna email viene inviata.</p>
      </div> : <p>Impossibile preparare la notifica: controlla le colonne Stato, Cliente, Richiesta e Notifica al cliente e i valori della richiesta. Annulla per tornare alla pagina.</p>}
    </Dialog>
  );
}
