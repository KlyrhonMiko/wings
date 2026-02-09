import { forwardRef } from "react";
import { Feather } from "lucide-react";
import type { Order, OrderBatch } from "@/types";
import { groupByPerson, groupByFlavor } from "@/lib/utils";

interface ExportReceiptProps {
  orders: Order[];
  confirmedBatches: OrderBatch[];
  allSessionOrders: Order[];
  byPerson: Record<string, Record<string, number>>;
}

export const ExportReceipt = forwardRef<HTMLDivElement, ExportReceiptProps>(
  function ExportReceipt(
    { orders, confirmedBatches, allSessionOrders, byPerson },
    ref
  ) {
    const sessionByPerson = groupByPerson(allSessionOrders);
    const sessionByFlavor = groupByFlavor(allSessionOrders);
    const sessionTotalWings = allSessionOrders.length;

    return (
      <div
        ref={ref}
        style={{
          display: "none",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        <div
          style={{
            backgroundColor: "#fff",
            padding: "32px",
            width: "420px",
          }}
        >
          {/* Header */}
          <div style={{ textAlign: "center", marginBottom: "20px" }}>
            <div
              style={{
                display: "inline-flex",
                width: "48px",
                height: "48px",
                borderRadius: "12px",
                background: "linear-gradient(135deg, #f97316, #f59e0b)",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: "12px",
              }}
            >
              <Feather
                size={24}
                strokeWidth={2}
                style={{ color: "#fff" }}
              />
            </div>
            <h2
              style={{
                fontSize: "20px",
                fontWeight: 700,
                color: "#1c1917",
                margin: "0 0 4px 0",
              }}
            >
              Session Summary
            </h2>
            <p style={{ fontSize: "12px", color: "#a8a29e", margin: 0 }}>
              {confirmedBatches.length + (orders.length > 0 ? 1 : 0)} order
              {confirmedBatches.length + (orders.length > 0 ? 1 : 0) !== 1
                ? "s"
                : ""}{" "}
              · {sessionTotalWings} wings total
            </p>
          </div>

          {/* Date line */}
          <div
            style={{
              borderTop: "2px dashed #e7e5e4",
              margin: "0 0 12px 0",
            }}
          />
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: "11px",
              color: "#a8a29e",
              fontFamily: "monospace",
              marginBottom: "12px",
            }}
          >
            <span>
              {new Date().toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </span>
            <span>
              {new Date().toLocaleTimeString("en-US", {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          </div>
          <div
            style={{
              borderTop: "2px dashed #e7e5e4",
              margin: "0 0 16px 0",
            }}
          />

          {/* Summary by Person */}
          <div style={{ marginBottom: "16px" }}>
            <div
              style={{
                fontSize: "11px",
                fontWeight: 700,
                color: "#1c1917",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
                marginBottom: "12px",
              }}
            >
              Summary by Person
            </div>
            {Object.entries(sessionByPerson).map(
              ([personName, flavorCounts]) => {
                const personTotal = Object.values(flavorCounts).reduce(
                  (a, b) => a + b,
                  0
                );
                return (
                  <div
                    key={`export-person-${personName}`}
                    style={{ marginBottom: "12px" }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: "6px",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "11px",
                          fontWeight: 700,
                          color: "#78716c",
                          textTransform: "uppercase",
                          letterSpacing: "0.05em",
                        }}
                      >
                        {personName}
                      </span>
                      <span
                        style={{
                          fontSize: "10px",
                          fontWeight: 600,
                          color: "#78716c",
                          backgroundColor: "#f5f5f4",
                          padding: "2px 8px",
                          borderRadius: "9999px",
                        }}
                      >
                        {personTotal} wing{personTotal !== 1 ? "s" : ""}
                      </span>
                    </div>
                    {Object.entries(flavorCounts)
                      .sort(([, a], [, b]) => b - a)
                      .map(([flavor, count]) => (
                        <div
                          key={`export-${personName}-${flavor}`}
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            fontFamily: "monospace",
                            fontSize: "13px",
                            padding: "2px 0 2px 8px",
                          }}
                        >
                          <span style={{ color: "#44403c" }}>
                            <span
                              style={{ color: "#a8a29e", marginRight: "8px" }}
                            >
                              {count}x
                            </span>
                            {flavor}
                          </span>
                          <span
                            style={{
                              color: "#a8a29e",
                              fontSize: "11px",
                              flexShrink: 0,
                              marginLeft: "8px",
                            }}
                          >
                            {count} pc{count > 1 ? "s" : ""}
                          </span>
                        </div>
                      ))}
                  </div>
                );
              }
            )}
          </div>

          <div
            style={{
              borderTop: "2px dashed #e7e5e4",
              margin: "0 0 16px 0",
            }}
          />

          {/* All Flavors */}
          <div style={{ marginBottom: "16px" }}>
            <div
              style={{
                fontSize: "11px",
                fontWeight: 700,
                color: "#1c1917",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
                marginBottom: "8px",
              }}
            >
              All Flavors
            </div>
            {Object.entries(sessionByFlavor)
              .sort(([, a], [, b]) => b - a)
              .map(([flavor, count]) => (
                <div
                  key={`export-flavor-${flavor}`}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontFamily: "monospace",
                    fontSize: "13px",
                    padding: "2px 0",
                  }}
                >
                  <span style={{ color: "#44403c" }}>
                    <span style={{ color: "#a8a29e", marginRight: "8px" }}>
                      {count}x
                    </span>
                    {flavor}
                  </span>
                  <span
                    style={{
                      color: "#a8a29e",
                      fontSize: "11px",
                      flexShrink: 0,
                      marginLeft: "8px",
                    }}
                  >
                    {count} pc{count > 1 ? "s" : ""}
                  </span>
                </div>
              ))}
          </div>

          <div
            style={{
              borderTop: "2px dashed #e7e5e4",
              margin: "0 0 16px 0",
            }}
          />

          {/* Order Details */}
          <div style={{ marginBottom: "16px" }}>
            <div
              style={{
                fontSize: "11px",
                fontWeight: 700,
                color: "#1c1917",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
                marginBottom: "12px",
              }}
            >
              Order Details
            </div>
            {confirmedBatches.map((batch) => {
              const batchByPerson = groupByPerson(batch.items);
              return (
                <div
                  key={`export-batch-${batch.orderNumber}`}
                  style={{ marginBottom: "12px" }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      marginBottom: "8px",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "11px",
                        fontWeight: 700,
                        color: "#78716c",
                        textTransform: "uppercase",
                        letterSpacing: "0.05em",
                      }}
                    >
                      Order #{batch.orderNumber}
                    </span>
                    <span
                      style={{
                        fontSize: "10px",
                        fontFamily: "monospace",
                        color: "#d6d3d1",
                      }}
                    >
                      {new Date(batch.confirmedAt).toLocaleTimeString("en-US", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                    <span
                      style={{
                        flex: 1,
                        height: "1px",
                        backgroundColor: "#f5f5f4",
                      }}
                    />
                    <span
                      style={{
                        fontSize: "10px",
                        fontWeight: 600,
                        color: "#10b981",
                        backgroundColor: "#ecfdf5",
                        padding: "2px 8px",
                        borderRadius: "9999px",
                      }}
                    >
                      {batch.items.length} wing
                      {batch.items.length !== 1 ? "s" : ""}
                    </span>
                  </div>
                  {Object.entries(batchByPerson).map(
                    ([personName, flavorCounts]) => (
                      <div
                        key={`export-batch-${batch.orderNumber}-${personName}`}
                        style={{ marginBottom: "6px" }}
                      >
                        <div
                          style={{
                            fontSize: "10px",
                            fontWeight: 700,
                            color: "#a8a29e",
                            textTransform: "uppercase",
                            letterSpacing: "0.05em",
                            marginBottom: "4px",
                            paddingLeft: "8px",
                          }}
                        >
                          {personName}
                        </div>
                        {Object.entries(flavorCounts).map(([flavor, count]) => (
                          <div
                            key={`export-batch-${batch.orderNumber}-${personName}-${flavor}`}
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              fontFamily: "monospace",
                              fontSize: "12px",
                              padding: "1px 0 1px 8px",
                            }}
                          >
                            <span style={{ color: "#44403c" }}>
                              <span
                                style={{
                                  color: "#a8a29e",
                                  marginRight: "8px",
                                }}
                              >
                                {count}x
                              </span>
                              {flavor}
                            </span>
                            <span
                              style={{
                                color: "#a8a29e",
                                fontSize: "10px",
                                flexShrink: 0,
                                marginLeft: "8px",
                              }}
                            >
                              {count} pc{count > 1 ? "s" : ""}
                            </span>
                          </div>
                        ))}
                      </div>
                    )
                  )}
                </div>
              );
            })}
            {orders.length > 0 && (
              <div style={{ marginBottom: "12px" }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    marginBottom: "8px",
                  }}
                >
                  <span
                    style={{
                      fontSize: "11px",
                      fontWeight: 700,
                      color: "#78716c",
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                    }}
                  >
                    Order #{confirmedBatches.length + 1}
                  </span>
                  <span
                    style={{
                      flex: 1,
                      height: "1px",
                      backgroundColor: "#f5f5f4",
                    }}
                  />
                  <span
                    style={{
                      fontSize: "10px",
                      fontWeight: 600,
                      color: "#f59e0b",
                      backgroundColor: "#fffbeb",
                      padding: "2px 8px",
                      borderRadius: "9999px",
                    }}
                  >
                    Current
                  </span>
                </div>
                {Object.entries(byPerson).map(([personName, flavorCounts]) => (
                  <div
                    key={`export-current-${personName}`}
                    style={{ marginBottom: "6px" }}
                  >
                    <div
                      style={{
                        fontSize: "10px",
                        fontWeight: 700,
                        color: "#a8a29e",
                        textTransform: "uppercase",
                        letterSpacing: "0.05em",
                        marginBottom: "4px",
                        paddingLeft: "8px",
                      }}
                    >
                      {personName}
                    </div>
                    {Object.entries(flavorCounts).map(([flavor, count]) => (
                      <div
                        key={`export-current-${personName}-${flavor}`}
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          fontFamily: "monospace",
                          fontSize: "12px",
                          padding: "1px 0 1px 8px",
                        }}
                      >
                        <span style={{ color: "#44403c" }}>
                          <span
                            style={{ color: "#a8a29e", marginRight: "8px" }}
                          >
                            {count}x
                          </span>
                          {flavor}
                        </span>
                        <span
                          style={{
                            color: "#a8a29e",
                            fontSize: "10px",
                            flexShrink: 0,
                            marginLeft: "8px",
                          }}
                        >
                          {count} pc{count > 1 ? "s" : ""}
                        </span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div
            style={{
              borderTop: "2px dashed #e7e5e4",
              margin: "0 0 12px 0",
            }}
          />

          {/* Grand Total */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "16px",
            }}
          >
            <span
              style={{
                fontSize: "14px",
                fontWeight: 700,
                color: "#1c1917",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              }}
            >
              Grand Total
            </span>
            <span
              style={{ fontSize: "24px", fontWeight: 800, color: "#1c1917" }}
            >
              {sessionTotalWings}{" "}
              <span
                style={{
                  fontSize: "14px",
                  fontWeight: 600,
                  color: "#a8a29e",
                }}
              >
                wings
              </span>
            </span>
          </div>
        </div>
      </div>
    );
  }
);
